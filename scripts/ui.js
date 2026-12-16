// =============================================================
// ui.js — Product renderers, shop grid, wishlist, lookbook
// Depends on: products.js, auth.js, cart.js
// =============================================================

// ── Shared helpers ────────────────────────────────────────────
function getProductPriceNumber(product) {
  const n = parseFloat(String(product?.price || '').replace(/[^0-9.]/g, ''));
  return isFinite(n) ? n : 0;
}

function getPrimaryCategory(product) {
  if (Array.isArray(product?.categories) && product.categories.length) return String(product.categories[0]);
  if (product?.categories) return String(product.categories);
  if (product?.category) return String(product.category);
  return '';
}

function getDefaultOptionLabel(product) {
  if (Array.isArray(product?.colors) && product.colors.length) return product.colors[0]?.name || '';
  if (Array.isArray(product?.skullOptions) && product.skullOptions.length) {
    const skull = product.skullOptions[0];
    const hoodie = skull?.hoodies?.[0];
    return hoodie?.name && skull?.name ? `${skull.name} / ${hoodie.name}` : skull?.name || '';
  }
  return '';
}

function renderUrgencyTagBadge(product, tone = 'overlay') {
  const tag = normalizeUrgencyTag(product?.urgencyTag);
  if (!tag) return '';
  const cls = tone === 'inline' ? 'border-amber-400/60 text-white bg-red-950/25' : 'border-amber-400/60 text-white bg-red-950/45';
  return `<span class="text-[10px] font-medium tracking-[0.18em] px-2 py-1 border ${cls}">${tag}</span>`;
}

const cutoutImageCache = new Map();

function isMockupBackgroundCutoutCandidate(src = '') {
  return /(?:tapstitch\.com|aliyuncs\.com)\/hugepod\/material\/custom_printing\//i.test(String(src));
}

function getProductImageClasses(_src, baseClasses) {
  if (!baseClasses) return ''; // NOTE: Was 'bg-white'
  
  /*
  // NOTE: This logic previously forced a white background on all product images
  // to ensure visibility when background removal fails. It has been commented out
  // to allow the original element backgrounds (or transparent PNGs) to show through.
  //
  // const cleaned = baseClasses.replace(/\bbg-[^\s"']+/g, '').replace(/\s+/g, ' ').trim();
  // return (cleaned ? cleaned + ' ' : '') + 'bg-white';
  */
  
  // Return the base classes without injecting 'bg-white' override
  return baseClasses;
}

function getCardHoverSwapImages(product, imageOverride) {
  const images = Array.isArray(imageOverride) && imageOverride.length
    ? imageOverride.filter(Boolean)
    : Array.isArray(product?.images) ? product.images.filter(Boolean) : [];
  if (images.length < 2) return null;
  return images;
}

function attachProductCardHoverSwap(card, product, imageOverride) {
  const images = getCardHoverSwapImages(product, imageOverride);
  const img = card?.querySelector('img');
  if (!img || !images) return;

  const primaryImage = images[0];
  const hoverImage = images[1];
  const FADE_DURATION_MS = 180;
  const parent = img.parentElement;
  if (!parent) return;
  if (window.getComputedStyle(parent).position === 'static') {
    parent.style.position = 'relative';
  }
  parent.style.overflow = 'hidden';

  
  img.style.transition = img.style.transition
    ? `${img.style.transition}, opacity ${FADE_DURATION_MS}ms ease`
    : `opacity ${FADE_DURATION_MS}ms ease`;

  const overlay = img.cloneNode(false);
  overlay.removeAttribute('id');
  overlay.removeAttribute('srcset');
  overlay.src = hoverImage;
  overlay.alt = img.alt;
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.position = 'absolute';
  overlay.style.inset = '0';
  overlay.style.width = '100%';
  overlay.style.height = img.style.height || '100%';
  overlay.style.maxHeight = img.style.maxHeight || '';
  overlay.style.aspectRatio = img.style.aspectRatio || '';
  overlay.style.objectFit = img.style.objectFit || '';
  overlay.style.objectPosition = img.style.objectPosition || '';
  overlay.style.opacity = '0';
  overlay.style.pointerEvents = 'none';
  overlay.style.zIndex = '0';
  overlay.style.transition = `opacity ${FADE_DURATION_MS}ms ease`;
  parent.insertBefore(overlay, img);



  const preload = new Image();
  preload.src = hoverImage;

  const showImage = (src) => {
    if (!src) return;
    const showOverlay = src === hoverImage;
    overlay.style.opacity = showOverlay ? '1' : '0';
    img.style.opacity = showOverlay ? '0' : '1';
  };

  queueBackgroundCutout(img, primaryImage);
  queueBackgroundCutout(overlay, hoverImage);
  card.addEventListener('mouseenter', () => showImage(hoverImage));
  card.addEventListener('mouseleave', () => showImage(primaryImage));
  card.addEventListener('focusin', () => showImage(hoverImage));
  card.addEventListener('focusout', () => showImage(primaryImage));
}

function averageRgb(samples) {
  if (!samples.length) return [0, 0, 0];
  const total = samples.reduce((acc, [r, g, b]) => {
    acc[0] += r;
    acc[1] += g;
    acc[2] += b;
    return acc;
  }, [0, 0, 0]);
  return total.map((value) => value / samples.length);
}

function getBackgroundReferenceColor(data, width, height) {
  const step = Math.max(1, Math.floor(Math.min(width, height) / 40));
  const margin = Math.max(2, step * 2);
  const points = [
    [margin, margin],
    [width - margin - 1, margin],
    [margin, height - margin - 1],
    [width - margin - 1, height - margin - 1],
    [Math.floor(width / 2), margin],
    [Math.floor(width / 2), height - margin - 1],
    [margin, Math.floor(height / 2)],
    [width - margin - 1, Math.floor(height / 2)]
  ];
  const samples = [];
  points.forEach(([x, y]) => {
    const startX = Math.max(0, x - step);
    const startY = Math.max(0, y - step);
    const endX = Math.min(width, x + step);
    const endY = Math.min(height, y + step);
    for (let py = startY; py < endY; py += 1) {
      for (let px = startX; px < endX; px += 1) {
        const idx = (py * width + px) * 4;
        samples.push([data[idx], data[idx + 1], data[idx + 2]]);
      }
    }
  });
  return averageRgb(samples);
}

function removeSolidBackgroundFromImage(sourceImage) {
  const canvas = document.createElement('canvas');
  const width = sourceImage.naturalWidth || sourceImage.width;
  const height = sourceImage.naturalHeight || sourceImage.height;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(sourceImage, 0, 0, width, height);

  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const [bgR, bgG, bgB] = getBackgroundReferenceColor(data, width, height);
  const solidThreshold = 30;
  const featherThreshold = 72;
  const visited = new Uint8Array(width * height);
  const backgroundMask = new Uint8Array(width * height);
  const queue = [];
  let queueIndex = 0;

  const colorDistanceAt = (pixelIndex) => {
    const idx = pixelIndex * 4;
    const dr = data[idx] - bgR;
    const dg = data[idx + 1] - bgG;
    const db = data[idx + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const enqueueIfBackground = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const pixelIndex = y * width + x;
    if (visited[pixelIndex]) return;
    visited[pixelIndex] = 1;
    if (colorDistanceAt(pixelIndex) <= solidThreshold) {
      backgroundMask[pixelIndex] = 1;
      queue.push(pixelIndex);
    }
  };

  for (let x = 0; x < width; x += 1) {
    enqueueIfBackground(x, 0);
    enqueueIfBackground(x, height - 1);
  }
  for (let y = 1; y < height - 1; y += 1) {
    enqueueIfBackground(0, y);
    enqueueIfBackground(width - 1, y);
  }

  while (queueIndex < queue.length) {
    const pixelIndex = queue[queueIndex++];
    const x = pixelIndex % width;
    const y = Math.floor(pixelIndex / width);
    enqueueIfBackground(x + 1, y);
    enqueueIfBackground(x - 1, y);
    enqueueIfBackground(x, y + 1);
    enqueueIfBackground(x, y - 1);
  }

  for (let pixelIndex = 0; pixelIndex < backgroundMask.length; pixelIndex += 1) {
    if (!backgroundMask[pixelIndex]) continue;
    const idx = pixelIndex * 4;
    data[idx + 3] = 0;
  }

  for (let pixelIndex = 0; pixelIndex < backgroundMask.length; pixelIndex += 1) {
    if (backgroundMask[pixelIndex]) continue;
    const distance = colorDistanceAt(pixelIndex);
    if (distance >= featherThreshold) continue;

    const x = pixelIndex % width;
    const y = Math.floor(pixelIndex / width);
    let touchesBackground = false;

    for (let oy = -1; oy <= 1 && !touchesBackground; oy += 1) {
      for (let ox = -1; ox <= 1; ox += 1) {
        if (ox === 0 && oy === 0) continue;
        const nx = x + ox;
        const ny = y + oy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        if (backgroundMask[ny * width + nx]) {
          touchesBackground = true;
          break;
        }
      }
    }

    if (!touchesBackground) continue;

    const idx = pixelIndex * 4;
    const alphaRatio = Math.max(0, (distance - solidThreshold) / (featherThreshold - solidThreshold));
    data[idx + 3] = Math.min(data[idx + 3], Math.round(255 * alphaRatio));
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL('image/png');
}

function queueBackgroundCutout(img, src, options = {}) {
  if (!img) return;
  const targetSrc = String(src || img.currentSrc || img.src || '');
  if (!options.force && !isMockupBackgroundCutoutCandidate(targetSrc)) return;
  if (img.dataset.cutoutSource === targetSrc) return;

  img.dataset.cutoutSource = targetSrc;
  const replaceSrc = options.replaceSrc !== false;

  const applyProcessed = (processedSrc) => {
    if (!processedSrc || img.dataset.cutoutSource !== targetSrc) return;
    if (replaceSrc && img.src !== processedSrc) img.src = processedSrc;
  };

  if (cutoutImageCache.has(targetSrc)) {
    applyProcessed(cutoutImageCache.get(targetSrc));
    return;
  }

  const sourceImage = new Image();
  sourceImage.crossOrigin = 'anonymous';
  sourceImage.onload = () => {
    try {
      const processedSrc = removeSolidBackgroundFromImage(sourceImage);
      cutoutImageCache.set(targetSrc, processedSrc);
      applyProcessed(processedSrc);
    } catch (_) {
      cutoutImageCache.set(targetSrc, targetSrc);
    }
  };
  sourceImage.onerror = () => {
    cutoutImageCache.set(targetSrc, targetSrc);
  };
  sourceImage.src = targetSrc;
}

// ── Related products ──────────────────────────────────────────
function getRelatedProducts(currentProduct, limit = 4) {
  const currentCategory = getPrimaryCategory(currentProduct).toLowerCase();
  const currentPrice = getProductPriceNumber(currentProduct);
  return PRODUCTS
    .filter((p) => p.id !== currentProduct.id)
    .map((p) => {
      const sameCategory = currentCategory && getPrimaryCategory(p).toLowerCase() === currentCategory;
      const priceScore = Math.max(0, 2 - Math.abs(currentPrice - getProductPriceNumber(p)) / 20);
      const badgeBonus = currentProduct.badge && p.badge === currentProduct.badge ? 0.4 : 0;
      return { product: p, score: (sameCategory ? 3 : 0) + priceScore + badgeBonus };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((e) => e.product);
}

function renderRelatedProducts(currentProduct) {
  const grid = document.getElementById('related-products-grid');
  if (!grid) return;
  const related = getRelatedProducts(currentProduct, 4);
  grid.innerHTML = '';
  if (!related.length) {
    grid.innerHTML = '<p class="col-span-full text-sm text-gray-400">No similar items found yet.</p>';
    return;
  }
  related.forEach((product) => {
    const image = product.images?.[0] || 'https://placehold.co/600x600/222222/ffffff?text=Product';
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'text-left border border-white/10 hover:border-white transition bg-transparent overflow-hidden';
    card.innerHTML = `
      <div class="relative overflow-hidden bg-neutral-900">
        <img src="${image}" alt="${product.title}" class="${getProductImageClasses(image, 'w-full h-36 object-contain bg-neutral-900')}" onerror="this.onerror=null;this.src='https://placehold.co/600x600/222222/ffffff?text=Product'">
      </div>
      <div class="p-2">
        <p class="text-xs text-white truncate">${product.title}</p>
        <p class="text-xs text-gray-400">${product.price || ''}</p>
      </div>`;
    queueBackgroundCutout(card.querySelector('img'), image);
    attachProductCardHoverSwap(card, product);
    card.addEventListener('click', () => { navigateToProduct(product.id); });
    grid.appendChild(card);
  });
}

// ── Shop grid ─────────────────────────────────────────────────
function renderShopGrid(productsToRender, title = 'ALL PRODUCTS', options = {}) {
  const gridContainer = document.getElementById(options.gridId || 'shop-product-grid');
  const shopTitle = document.getElementById(options.titleId || 'shop-title');
  if (!gridContainer || !shopTitle) return;

  shopTitle.textContent = title;
  gridContainer.innerHTML = '';

  if (!productsToRender.length) {
    gridContainer.innerHTML = '<p class="col-span-full text-gray-400 text-center py-10 text-xl">No products found matching your criteria.</p>';
    return;
  }

  productsToRender.forEach((product) => {
    const colors = Array.isArray(product.colors) ? product.colors : [];
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    const colorVariant = options.colorVariants?.get(product.id);
    const colorImages = Array.isArray(colorVariant?.images) ? colorVariant.images.filter(Boolean) : [];
    const cardImage = colorImages[0] || product.images?.[0] || '';
    const defaultOptionLabel = getDefaultOptionLabel(product);
    const firstColor = colorVariant
      ? { name: colorVariant.familyName, color: colorVariant.swatchClass }
      : colors[0] || { name: 'Black', color: 'bg-black' };

    const card = document.createElement('div');
    card.className = 'bg-transparent overflow-hidden shadow-lg border border-white/10 cursor-pointer hover:border-white transition';
    card.onclick = () => { navigateToProduct(product.id); };

    card.innerHTML = `
      <div class="relative overflow-hidden">
        ${window.wishlistButtonMarkup(product.id)}
        <img src="${cardImage}" alt="${product.title}" class="${getProductImageClasses(cardImage, 'w-full max-h-80 aspect-[4/5] object-contain bg-neutral-900')}" style="width:100%;height:auto;">
        ${(product.badge || normalizeUrgencyTag(product.urgencyTag)) ? `
          <div class="absolute top-3 right-3 flex flex-col items-end gap-1">
            ${product.badge ? `<span class="bg-blue-900 text-white text-xs px-2 py-1 font-medium">${product.badge}</span>` : ''}
            ${renderUrgencyTagBadge(product)}
          </div>` : ''}
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-white mb-1">${product.title}</h3>
        <p class="text-sm text-gray-400">${product.price}</p>
        <div class="flex justify-start space-x-2 mt-2">
          <div class="w-3 h-3 ${firstColor.color} border border-white/50" title="${firstColor.name}"></div>
          ${colors.length > 1 ? `<span class="text-xs text-gray-500"> + ${colors.length - 1} colors</span>` : ''}
        </div>
        <div data-quick-controls class="mt-3 flex gap-2">
          ${sizes.length ? `
            <select data-quick-size class="flex-1 bg-neutral-900 border border-white/15 p-2 text-white text-xs focus:outline-none focus:border-white/40">
              ${sizes.map((s) => `<option value="${s}">${s}</option>`).join('')}
            </select>` : ''}
          <button type="button" data-quick-add class="px-3 py-2 border border-white/25 text-white text-xs uppercase tracking-[0.15em] hover:border-white transition">Quick Add</button>
        </div>
      </div>`; 

    queueBackgroundCutout(card.querySelector('img'), cardImage);
    attachProductCardHoverSwap(card, product, colorImages);

    // Wishlist toggle
    card.querySelector('[data-wishlist-toggle]')?.addEventListener('click', async (e) => {
      e.preventDefault(); e.stopPropagation();
      const changed = await window.toggleWishlistProduct(product.id);
      if (changed) renderShopGrid(productsToRender, title, options);
    });

    // Quick controls stop propagation
    card.querySelector('[data-quick-controls]')?.addEventListener('click', (e) => e.stopPropagation());

    // Quick Add
    card.querySelector('[data-quick-add]')?.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (!window.Cart?.add) return;
      const sizeSelect = card.querySelector('[data-quick-size]');
      const priceCents = Math.round(getProductPriceNumber(product) * 100);
      Cart.add({
        id: product.id, title: product.title, priceCents, qty: 1,
        color: colorVariant?.cartLabel || defaultOptionLabel || undefined,
        size: sizeSelect?.value || undefined,
        image: cardImage || undefined,
      });
      Cart.open();
    });

    gridContainer.appendChild(card);
  });

  // Restore previous scroll position for this collection if present
  setTimeout(() => {
    const map = {
      'skate-product-grid': '#skate',
      'kinetic-product-grid': '#kinetic',
      'shop-product-grid': '#shop',
      'wishlist-product-grid': '#wishlist'
    };
    const gridHash = map[options.gridId] || (window.location.hash || '#shop').split('?')[0];
    try {
      const pos = parseInt(sessionStorage.getItem(`scrollPos:${gridHash}`) || '0', 10);
      if (pos) {
        window.scrollTo(0, pos);
        sessionStorage.removeItem(`scrollPos:${gridHash}`);
      }
    } catch (e) {}
  }, 60);
}

// Navigation helpers: save scroll + collection before navigating to product
function navigateToProduct(productId) {
  try {
    const currentHash = (window.location.hash || '#shop').split('?')[0];
    const isProductPage = /^\/products\/[^/]+\/?$/.test(window.location.pathname)
      || PRODUCTS.some((product) => `#${product.id}` === currentHash);
    if (!isProductPage) {
      sessionStorage.setItem(`scrollPos:${currentHash}`, String(window.scrollY || 0));
      sessionStorage.setItem('lastCollectionHash', currentHash);
      sessionStorage.setItem('lastCollectionUrl', window.location.href);
    }
  } catch (e) {}
  window.location.href = `/products/${encodeURIComponent(productId)}`;
}

function goBackToLastCollection(defaultUrl = '/shop.html') {
  try {
    const savedCollectionUrl = sessionStorage.getItem('lastCollectionUrl');
    if (savedCollectionUrl) {
      sessionStorage.removeItem('lastCollectionUrl');
      window.location.href = savedCollectionUrl;
      return;
    }
    const savedCollection = sessionStorage.getItem('lastCollectionHash');
    const target = savedCollection && savedCollection !== '#shop' && savedCollection !== 'shop.html'
      ? `/index.html${savedCollection}`
      : defaultUrl;
    window.location.href = target;
  } catch (e) {
    window.location.href = defaultUrl;
  }
}

function updateBackToCollectionButton() {
  const nodes = Array.from(document.querySelectorAll('[data-back-to-collection-link]'));
  if (!nodes.length) return;
  const hash = sessionStorage.getItem('lastCollectionHash') || (window.location.hash || 'shop.html').split('?')[0];
  const mapLabel = {
    '#shop': 'Back to All Products',
    'shop.html': 'Back to All Products',
    '#skate': 'Back to Skate',
    '#kinetic': 'Back to Kinetic'
  };
  const label = mapLabel[hash] || 'Back to All Products';
  nodes.forEach((n) => { n.textContent = label; });
}

function renderKineticCollectionFromProducts() {
  const kineticProducts = PRODUCTS.filter((product) => {
    const haystack = [
      product?.id,
      product?.title,
      product?.badge,
      product?.keywords,
      Array.isArray(product?.categories) ? product.categories.join(' ') : product?.categories,
      product?.category,
      Array.isArray(product?.colors) ? product.colors.map((color) => color?.name || '').join(' ') : ''
    ].join(' ').toLowerCase();
    return haystack.includes('kinetic');
  });

  renderShopGrid(kineticProducts, 'KINETIC COLLECTION', {
    gridId: 'kinetic-product-grid',
    titleId: 'kinetic-title'
  });
}

function renderSkateCollectionFromProducts() {
  const skateProducts = PRODUCTS.filter((product) => {
    const haystack = [
      product?.id,
      product?.title,
      product?.badge,
      product?.keywords,
      Array.isArray(product?.categories) ? product.categories.join(' ') : product?.categories,
      product?.category,
      Array.isArray(product?.colors) ? product.colors.map((color) => color?.name || '').join(' ') : ''
    ].join(' ').toLowerCase();
    return haystack.includes('deck');
  });

  renderShopGrid(skateProducts, 'SKATE COLLECTION', {
    gridId: 'skate-product-grid',
    titleId: 'skate-title'
  });
}

// ── Wishlist page ─────────────────────────────────────────────
window.renderWishlistPage = function () {
  const grid = document.getElementById('wishlist-product-grid');
  if (!grid) return;

  if (!authState.user) {
    grid.innerHTML = `
      <div class="col-span-full border border-white/10 bg-neutral-900/50 p-6 text-center">
        <p class="text-gray-300 mb-4">Sign in to use your account wishlist.</p>
        <button type="button" id="wishlist-signin-btn" class="px-6 py-3 bg-white text-black font-semibold uppercase tracking-widest text-sm hover:bg-gray-200 transition">Sign in with Google</button>
      </div>`;
    document.getElementById('wishlist-signin-btn')?.addEventListener('click', () => {
      document.getElementById('account-signin-button')?.click();
    });
    return;
  }

  const products = PRODUCTS.filter((p) => authState.wishlistIds.has(p.id));
  if (!products.length) {
    grid.innerHTML = '<p class="col-span-full text-gray-400 text-center py-10 text-xl">Your wishlist is empty.</p>';
    return;
  }

  grid.innerHTML = '';
  products.forEach((product) => {
    const image = product.images?.[0] || 'https://placehold.co/600x600/222222/ffffff?text=Product';
    const card = document.createElement('div');
    card.className = 'bg-transparent overflow-hidden shadow-lg border border-white/10 cursor-pointer hover:border-white transition';
    card.innerHTML = `
      <div class="relative overflow-hidden">
        ${window.wishlistButtonMarkup(product.id)}
        <img src="${image}" alt="${product.title}" class="${getProductImageClasses(image, 'w-full h-80 object-contain bg-neutral-900')}">
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-white mb-1">${product.title}</h3>
        <p class="text-sm text-gray-400">${product.price || ''}</p>
      </div>`;
    queueBackgroundCutout(card.querySelector('img'), image);
    attachProductCardHoverSwap(card, product);
    card.addEventListener('click', () => { navigateToProduct(product.id); });
    card.querySelector('[data-wishlist-toggle]')?.addEventListener('click', async (e) => {
      e.preventDefault(); e.stopPropagation();
      const changed = await window.toggleWishlistProduct(product.id);
      if (changed) window.renderWishlistPage();
    });
    grid.appendChild(card);
  });
};

// ── Featured carousel (home page) ────────────────────────────
const FEATURED_RULE = ['SAIKO'];
const FEATURED_FALLBACK_IDS = ['genki-esquire-jacket', 'acd-kancho-hancho-shirt', 'genki-sakura-hoodie', 'acd-neko-pastel-cap', 'genki-america-snapback'];
const FEATURED_MATCH_MODE = 'any';

function parseFeaturedRuleTokens(ruleInput) {
  const raw = Array.isArray(ruleInput) ? ruleInput.join(' ') : String(ruleInput || '');
  const tokens = (raw.toLowerCase().match(/"[^"]+"|'[^']+'|[^\s,|]+/g) || [])
    .map((token) => token.replace(/^["']|["']$/g, '').trim())
    .filter(Boolean);
  const include = [];
  const exclude = [];
  tokens.forEach((token) => {
    if (token.startsWith('-') && token.length > 1) exclude.push(token.slice(1));
    else include.push(token);
  });
  return { include, exclude };
}

function getFeaturedHaystack(product) {
  return [
    product?.id,
    product?.title,
    product?.badge,
    product?.urgencyTag,
    product?.keywords,
    product?.category,
    Array.isArray(product?.categories) ? product.categories.join(' ') : product?.categories,
    Array.isArray(product?.colors) ? product.colors.map((c) => c?.name || '').join(' ') : ''
  ].join(' ').toLowerCase();
}

function getFeaturedColorMatchedImage(product) {
  const { include } = parseFeaturedRuleTokens(FEATURED_RULE);
  const colors = Array.isArray(product?.colors) ? product.colors : [];
  const getColorImage = (color) => {
    if (Array.isArray(color?.images) && color.images.length) return color.images[0];
    if (color?.image) return color.image;
    return '';
  };
  for (const term of include) {
    if (!term || term === 'has:urgencytag' || term === 'urgencytag:*') continue;
    const exactMatch = colors.find((color) => String(color?.name || '').trim().toLowerCase() === term);
    const partialMatch = colors.find((color) => String(color?.name || '').trim().toLowerCase().includes(term));
    const matchedImage = getColorImage(exactMatch) || getColorImage(partialMatch);
    if (matchedImage) return matchedImage;
  }
  return product?.images?.[0] || 'https://placehold.co/600x600/222222/ffffff?text=Product';
}

function getFeaturedProducts(limit = 5) {
  const { include, exclude } = parseFeaturedRuleTokens(FEATURED_RULE);
  const scored = PRODUCTS.map((product) => {
    const haystack = getFeaturedHaystack(product);
    const urgencyTag = String(product?.urgencyTag || '').trim().toLowerCase();
    const hasExcluded = exclude.some((term) => {
      if (term === 'has:urgencytag' || term === 'urgencytag:*') return Boolean(urgencyTag);
      return haystack.includes(term);
    });
    if (hasExcluded) return null;
    const matchFlags = include.map((term) => {
      if (term === 'has:urgencytag' || term === 'urgencytag:*') return Boolean(urgencyTag);
      return haystack.includes(term);
    });
    const hitCount = matchFlags.reduce((count, matched) => count + (matched ? 1 : 0), 0);
    const weightedScore = matchFlags.reduce((score, matched, index) => {
      if (!matched) return score;
      return score + (include.length - index);
    }, 0);
    const includePass = !include.length || (FEATURED_MATCH_MODE === 'all' ? hitCount === include.length : hitCount > 0);
    if (!includePass) return null;
    return { product, score: weightedScore, hitCount };
  }).filter(Boolean);
  let filtered = scored
    .sort((a, b) => (b.score - a.score) || (b.hitCount - a.hitCount))
    .map((item) => item.product);
  if (!filtered.length) {
    const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
    filtered = FEATURED_FALLBACK_IDS.map((id) => byId.get(id)).filter(Boolean);
  }
  if (filtered.length < limit) filtered = filtered.concat(PRODUCTS.filter((p) => !filtered.some((x) => x.id === p.id)));
  return filtered.slice(0, limit);
}

function renderNewArrivalsFromProducts() {
  const container = document.getElementById('new-items-carousel');
  if (!container) return;
  container.innerHTML = '';
  getFeaturedProducts(5).forEach((product, index) => {
    const visibilityClass = index === 3 ? ' hidden md:block' : index === 4 ? ' hidden xl:block' : '';
    const image = getFeaturedColorMatchedImage(product);
    const colors = Array.isArray(product.colors) ? product.colors : [];
    const colorDots = colors.slice(0, 5).map((c) => `<div class="w-4 h-4 ${c?.color || 'bg-black'} border border-white/50" title="${c?.name || ''}"></div>`).join('');
    const card = document.createElement('div');
    card.className = `bg-transparent overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition duration-300 border border-white/10 cursor-pointer${visibilityClass}`;
    card.onclick = () => { navigateToProduct(product.id); };
    card.innerHTML = `
      <div class="relative overflow-hidden">
        <img src="${image}" alt="${product.title}" class="${getProductImageClasses(image, 'w-full h-64 object-contain bg-neutral-900 transition duration-300 hover:opacity-80')}" onerror="this.onerror=null;this.src='https://placehold.co/600x600/222222/ffffff?text=Product'">
        <div class="absolute top-3 right-3 flex flex-col items-end gap-1">
          <span class="bg-blue-900 text-white text-xs px-2 py-1 font-medium">FEATURED</span>
          ${renderUrgencyTagBadge(product)}
        </div>
      </div>
      <div class="p-4 text-center">
        <h3 class="text-lg font-semibold text-white mb-1">${product.title}</h3>
        <p class="text-sm text-gray-400 mb-3">${product.price || ''}</p>
        ${colorDots ? `<div class="flex justify-center space-x-2">${colorDots}</div>` : ''}
      </div>`;
    queueBackgroundCutout(card.querySelector('img'), image);
    attachProductCardHoverSwap(card, product);
    container.appendChild(card);
  });
}

window.refreshFeaturedProducts = renderNewArrivalsFromProducts;
document.addEventListener('DOMContentLoaded', () => {
  renderNewArrivalsFromProducts();
  try { updateBackToCollectionButton(); } catch (e) {}

  // When menu navigation occurs, reset saved scroll for that collection
  try {
    const navRoot = document.getElementById('nav-inner');
    const normalize = (href) => {
      if (!href) return null;
      const h = String(href).split('?')[0];
      if (h.startsWith('shop.html')) return '#shop';
      if (h.startsWith('#skate')) return '#skate';
      if (h.startsWith('#kinetic')) return '#kinetic';
      return null;
    };
    const clearFor = (hash) => {
      if (!hash) return;
      try { sessionStorage.removeItem(`scrollPos:${hash}`); sessionStorage.setItem('lastCollectionHash', hash); } catch (e) {}
    };
    navRoot?.addEventListener('click', (ev) => {
      const a = ev.target.closest && ev.target.closest('a');
      if (!a) return;
      const hash = normalize(a.getAttribute('href'));
      if (hash) clearFor(hash);
    });
    // mobile nav menu
    const mobileMenu = document.getElementById('mobile-nav-menu');
    mobileMenu?.addEventListener('click', (ev) => {
      const a = ev.target.closest && ev.target.closest('a');
      if (!a) return;
      const hash = normalize(a.getAttribute('href'));
      if (hash) clearFor(hash);
    });
  } catch (e) {}
});

// ── New arrivals page ─────────────────────────────────────────
const NEW_ARRIVALS_LIMIT = 8;

function renderShopNewFromProducts() {
  const grid = document.getElementById('new-page-grid');
  if (!grid) return;
  grid.innerHTML = '';
  PRODUCTS.slice(0, NEW_ARRIVALS_LIMIT).forEach((product) => {
    const image = product.images?.[0] || 'https://placehold.co/600x600/222222/ffffff?text=Product';
    const card = document.createElement('div');
    card.className = 'bg-transparent overflow-hidden shadow-lg border border-white/10 cursor-pointer hover:border-white';
    card.onclick = () => { navigateToProduct(product.id); };
    card.innerHTML = `
      <div class="relative overflow-hidden">
        <img src="${image}" alt="${product.title}" class="${getProductImageClasses(image, 'w-full h-80 object-contain bg-neutral-900')}" onerror="this.onerror=null;this.src='https://placehold.co/600x600/222222/ffffff?text=Product'">
        <div class="absolute top-3 right-3 flex flex-col items-end gap-1">
          <span class="bg-blue-900 text-white text-xs px-2 py-1 font-medium">NEW</span>
          ${renderUrgencyTagBadge(product)}
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-white mb-1">${product.title}</h3>
        <p class="text-sm text-gray-400">${product.price || ''}</p>
      </div>`;
    queueBackgroundCutout(card.querySelector('img'), image);
    attachProductCardHoverSwap(card, product);
    grid.appendChild(card);
  });
}

// ── Wishlist button on PDP ────────────────────────────────────
window.updateProductWishlistButton = function () {
  const btn = document.getElementById('product-wishlist-toggle');
  if (!btn) return;
  const hash = (window.location.hash || '').split('?')[0].replace('#', '');
  const activeId = PRODUCTS.some((p) => p.id === hash) ? hash : '';
  if (!activeId) { btn.style.display = 'none'; return; }
  const wished = authState.wishlistIds.has(activeId);
  btn.style.display = 'block';
  btn.textContent = wished ? 'REMOVE FROM WISHLIST' : 'ADD TO WISHLIST';
  btn.classList.toggle('bg-white', wished);
  btn.classList.toggle('text-black', wished);
  btn.classList.toggle('border-white', wished);
  btn.classList.toggle('text-white', !wished);
};

// ── Product detail page ───────────────────────────────────────
function renderProduct(key) {
  const data = PRODUCTS.find((p) => p.id === key);
  if (!data) return;

  // Update back-link label based on where the user came from
  try { updateBackToCollectionButton(); } catch (e) {}

  const fallbackImages = data.images || [];
  const getImagesForColor = (colorObj) => {
    if (!colorObj) return fallbackImages;
    if (Array.isArray(colorObj.images) && colorObj.images.length) return colorObj.images;
    if (colorObj.image) return [colorObj.image];
    return fallbackImages;
  };

  const el = (id) => document.getElementById(id);
  const titleEl = el('product-title');
  const priceEl = el('product-price');
  const mainImg = el('product-main-image');
  const thumbs = el('product-thumbs');
  const thumbsPrev = el('product-thumbs-prev');
  const thumbsNext = el('product-thumbs-next');
  const badge = el('product-badge');
  const urgencyBadge = el('product-urgency-badge');
  const hoodieColorsContainer = el('product-hoodie-colors');
  const skullColorsContainer = el('product-skull-colors');
  const hoodieLabel = el('product-hoodie-label');
  const skullLabel = el('product-skull-label');
  const hoodieName = el('product-hoodie-name');
  const skullName = el('product-skull-name');
  const hoodieBlock = el('product-hoodie-block');
  const skullBlock = el('product-skull-block');
  const sizeBlock = el('product-size-block');
  const sizeName = el('product-size-name');
  const sizesContainer = el('product-sizes');
  const detailsList = el('product-details-list');
  const mainImgViewport = el('product-main-image-viewport');
  const mainImgWrapper = mainImg?.parentElement;
  const getSelectedSizeLabel = () => {
    const sizes = Array.isArray(data.sizes) ? data.sizes : [];
    return sizes[activeSize] || '';
  };
  const getSelectedSkullName = () => data.skullOptions?.[activeSkull]?.name || '';
  const getSelectedColorName = () => {
    if (data.skullOptions?.length) {
      return data.skullOptions?.[activeSkull]?.hoodies?.[activeHoodie]?.name || '';
    }
    return data.colors?.[activeColor]?.name || '';
  };
  const updateDisplayedPrice = () => {
    if (!priceEl || !window.Cart?.getPriceForSize) return;
    const price = Cart.getPriceForSize(data, getSelectedSizeLabel(), {
      skull: getSelectedSkullName(),
      color: getSelectedColorName(),
    });
    priceEl.textContent = `$${price.toFixed(2)}`;
  };

  const THUMBS_PER_PAGE = 3;
  let activeImageIndex = 0;
  let thumbWindowStart = 0;
  let currentGalleryImages = [];
  let activeSkull = 0;
  let activeHoodie = 0;
  let activeColor = 0;
  let activeSize = 0;

  // ── Zoom state ───────────────────────────────────────────────
  let zoomScale = 1;
  let panX = 0, panY = 0;
  let draggingZoom = false, movedWhileDragging = false;
  let dragStartClientX = 0, dragStartClientY = 0, dragStartPanX = 0, dragStartPanY = 0, dragPointerId = null;
  const ZOOM_TAP_SCALE = 2, ZOOM_MAX = 3;

  const clampZoomPan = () => {
    const w = mainImg?.clientWidth || 0, h = mainImg?.clientHeight || 0;
    const maxX = Math.max(0, ((zoomScale - 1) * w) / 2);
    const maxY = Math.max(0, ((zoomScale - 1) * h) / 2);
    panX = Math.max(-maxX, Math.min(maxX, panX));
    panY = Math.max(-maxY, Math.min(maxY, panY));
  };

  const applyZoomTransform = () => {
    clampZoomPan();
    if (mainImg) {
      mainImg.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoomScale})`;
      mainImg.style.cursor = zoomScale > 1 ? (draggingZoom ? 'grabbing' : 'grab') : 'zoom-in';
    }
  };

  const resetMainImageZoom = (animate = true) => {
    zoomScale = 1; panX = 0; panY = 0; draggingZoom = false; movedWhileDragging = false;
    if (mainImg) {
      mainImg.style.transition = animate ? 'transform 160ms ease' : 'none';
      applyZoomTransform();
      if (!animate) requestAnimationFrame(() => { mainImg.style.transition = 'transform 160ms ease'; });
    }
  };

  const toggleMainImageZoom = (clientX, clientY) => {
    if (!mainImg) return;
    if (zoomScale === 1) {
      const rect = mainImg.getBoundingClientRect();
      panX = -(clientX - rect.left - rect.width / 2) * (ZOOM_TAP_SCALE - 1);
      panY = -(clientY - rect.top - rect.height / 2) * (ZOOM_TAP_SCALE - 1);
      zoomScale = Math.min(ZOOM_MAX, ZOOM_TAP_SCALE);
      mainImg.style.transition = 'transform 160ms ease';
      applyZoomTransform();
    } else {
      resetMainImageZoom(true);
    }
  };

  if (mainImg) {
    mainImg.onpointerdown = (e) => {
      if (zoomScale <= 1) return;
      draggingZoom = true; movedWhileDragging = false; dragPointerId = e.pointerId;
      dragStartClientX = e.clientX; dragStartClientY = e.clientY; dragStartPanX = panX; dragStartPanY = panY;
      mainImg.style.transition = 'none'; mainImg.style.cursor = 'grabbing';
      try { mainImg.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    };
    mainImg.onpointermove = (e) => {
      if (!draggingZoom || e.pointerId !== dragPointerId) return;
      const dx = e.clientX - dragStartClientX, dy = e.clientY - dragStartClientY;
      if (Math.abs(dx) + Math.abs(dy) > 3) movedWhileDragging = true;
      panX = dragStartPanX + dx; panY = dragStartPanY + dy;
      applyZoomTransform(); e.preventDefault();
    };
    const endZoomDrag = (e) => {
      if (!draggingZoom || e?.pointerId !== dragPointerId) return;
      draggingZoom = false; dragPointerId = null;
      mainImg.style.transition = 'transform 80ms ease-out';
      applyZoomTransform();
      requestAnimationFrame(() => { mainImg.style.transition = 'transform 160ms ease'; });
      try { mainImg.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    mainImg.onpointerup = endZoomDrag;
    mainImg.onpointercancel = endZoomDrag;
    mainImg.ondragstart = () => false;
  }

  /*
  // NOTE: This portion of code forced a white background on the product detail main image 
  // and its wrapper inside the single product viewport, overriding transparency.
  // It has been commented out to allow transparent product graphics to render over the theme background.
  // 
  // if (mainImg) {
  //   try {
  //     mainImg.classList.add('bg-white');
  //     mainImg.style.backgroundColor = '#ffffff';
  //     if (mainImgWrapper) {
  //       mainImgWrapper.classList.add('bg-white');
  //       mainImgWrapper.style.backgroundColor = '#ffffff';
  //     }
  //   } catch (_) {}
  // }
  */

  // ── Swipe (non-zoomed) ────────────────────────────────────────
  const SWIPE_MIN = 36, SWIPE_MAX_V = 48, SWIPE_MAX_MS = 450;
  let swipePointerId = null, swipeStartX = 0, swipeStartY = 0, swipeDeltaX = 0, swipeDeltaY = 0, swipeStartTime = 0;
  let suppressClick = false;

  const goPrev = () => { if (activeImageIndex > 0) { activeImageIndex--; syncActiveImage(); } };
  const goNext = () => { if (activeImageIndex < currentGalleryImages.length - 1) { activeImageIndex++; syncActiveImage(); } };

  if (mainImgViewport) {
    mainImgViewport.onpointerdown = (e) => {
      if (e.button !== 0 || e.target?.closest('#product-thumbs-prev, #product-thumbs-next') || zoomScale > 1) return;
      swipePointerId = e.pointerId; swipeStartX = e.clientX; swipeStartY = e.clientY;
      swipeDeltaX = 0; swipeDeltaY = 0; swipeStartTime = Date.now();
      try { mainImgViewport.setPointerCapture(e.pointerId); } catch (_) {}
    };
    mainImgViewport.onpointermove = (e) => {
      if (swipePointerId === null || e.pointerId !== swipePointerId) return;
      swipeDeltaX = e.clientX - swipeStartX; swipeDeltaY = e.clientY - swipeStartY;
    };
    const finishSwipe = (e) => {
      if (swipePointerId === null || e?.pointerId !== swipePointerId) return;
      const elapsed = Date.now() - swipeStartTime;
      const isSwipe = zoomScale === 1 && Math.abs(swipeDeltaX) >= SWIPE_MIN && Math.abs(swipeDeltaY) <= SWIPE_MAX_V && elapsed <= SWIPE_MAX_MS;
      if (isSwipe) { suppressClick = true; swipeDeltaX < 0 ? goNext() : goPrev(); requestAnimationFrame(() => { suppressClick = false; }); }
      try { mainImgViewport.releasePointerCapture(e.pointerId); } catch (_) {}
      swipePointerId = null;
    };
    mainImgViewport.onpointerup = finishSwipe;
    mainImgViewport.onpointercancel = finishSwipe;
    mainImgViewport.onclick = (e) => {
      if (e.target?.closest('#product-thumbs-prev, #product-thumbs-next')) return;
      if (suppressClick) return;
      if (movedWhileDragging) { movedWhileDragging = false; return; }
      toggleMainImageZoom(e.clientX, e.clientY);
    };
  }

  if (thumbsPrev) thumbsPrev.onclick = goPrev;
  if (thumbsNext) thumbsNext.onclick = goNext;

  // ── Gallery sync ──────────────────────────────────────────────
  const backprintProductIds = new Set(['acd-organic-sweatshirt', 'genki-rainman-reverse-tee', 'ouroboros-sun-fade-fur-hoodie', 'acd-kancho-hancho-shirt']);

  const ensureBackprintBadge = () => {
    const existing = mainImgWrapper?.querySelector('.backprint-badge');
    const show = backprintProductIds.has(data.id) && activeImageIndex === 0;
    if (show && !existing) {
      const b = document.createElement('span');
      b.className = 'backprint-badge absolute bottom-2 left-2 px-2 py-1 bg-black/70 text-[11px] uppercase tracking-[0.25em] text-white border border-white/10';
      b.textContent = 'Back print shown';
      mainImgWrapper.appendChild(b);
    } else if (!show && existing) { existing.remove(); }
  };

  const renderThumbWindow = () => {
    const total = currentGalleryImages.length;
    thumbs.innerHTML = '';
    currentGalleryImages.slice(thumbWindowStart, thumbWindowStart + THUMBS_PER_PAGE).forEach((src, offset) => {
      const absIdx = thumbWindowStart + offset;
      const img = document.createElement('img');
      img.src = src; img.alt = `${data.title} ${absIdx + 1}`;
      img.className = 'product-thumb w-full h-24 object-contain rounded border border-white/10 cursor-pointer hover:opacity-80 transition bg-neutral-900';
      queueBackgroundCutout(img, src);
      img.dataset.index = absIdx;
      if (absIdx === activeImageIndex) img.classList.add('border-white', 'border-2');
      img.addEventListener('click', () => { activeImageIndex = absIdx; syncActiveImage(); });
      thumbs.appendChild(img);
    });
    if (thumbsPrev) thumbsPrev.disabled = total <= 1 || activeImageIndex <= 0;
    if (thumbsNext) thumbsNext.disabled = total <= 1 || activeImageIndex >= total - 1;
  };

  const syncActiveImage = () => {
    const total = currentGalleryImages.length;
    if (!total) { resetMainImageZoom(false); if (thumbsPrev) thumbsPrev.disabled = true; if (thumbsNext) thumbsNext.disabled = true; return; }
    activeImageIndex = Math.max(0, Math.min(activeImageIndex, total - 1));
    resetMainImageZoom(false);
    mainImg.src = currentGalleryImages[activeImageIndex];
    queueBackgroundCutout(mainImg, currentGalleryImages[activeImageIndex]);
    if (activeImageIndex < thumbWindowStart || activeImageIndex >= thumbWindowStart + THUMBS_PER_PAGE) {
      thumbWindowStart = Math.floor(activeImageIndex / THUMBS_PER_PAGE) * THUMBS_PER_PAGE;
    }
    renderThumbWindow();
    ensureBackprintBadge();
  };

  const renderGallery = (images) => {
    currentGalleryImages = (images?.length) ? images : fallbackImages;
    activeImageIndex = 0; thumbWindowStart = 0; syncActiveImage();
  };

  // ── Populate header fields ────────────────────────────────────
  if (titleEl) titleEl.textContent = data.title;
  if (priceEl) priceEl.textContent = data.price;
  if (hoodieLabel) hoodieLabel.textContent = data.primaryOptionLabel || 'Color';
  if (skullLabel) skullLabel.textContent = data.secondaryOptionLabel || 'Skull';
  if (badge) { badge.textContent = data.badge || ''; badge.style.display = data.badge ? 'inline-block' : 'none'; }
  if (urgencyBadge) {
    const tag = normalizeUrgencyTag(data.urgencyTag);
    urgencyBadge.textContent = tag;
    urgencyBadge.style.display = tag ? 'inline-block' : 'none';
  }

  // ── Variant selectors ─────────────────────────────────────────
  hoodieColorsContainer.innerHTML = '';
  skullColorsContainer.innerHTML = '';
  hoodieBlock.style.display = 'block';
  skullBlock.style.display = 'none';

  if (data.skullOptions?.length) {
    const useSecondaryThumbnails = data.secondaryOptionStyle === 'thumbnail';
    const getSkullThumbnail = (skull) => (
      skull?.thumbnail
      || skull?.hoodies?.find((hoodie) => Array.isArray(hoodie?.images) && hoodie.images.length)?.images?.[0]
      || skull?.hoodies?.find((hoodie) => hoodie?.image)?.image
      || skull?.images?.[0]
      || ''
    );
    const getComboImages = () => {
      const skull = data.skullOptions[activeSkull] || {};
      const hoodie = skull.hoodies?.[activeHoodie];
      if (hoodie?.images?.length) return hoodie.images;
      if (hoodie?.image) return [hoodie.image];
      return skull.images?.length ? skull.images : fallbackImages;
    };
    const renderHoodies = () => {
      const hoodies = data.skullOptions[activeSkull]?.hoodies || [];
      hoodieColorsContainer.innerHTML = '';
      hoodieBlock.style.display = hoodies.length ? 'block' : 'none';
      if (hoodieName) hoodieName.textContent = hoodies[activeHoodie]?.name || 'N/A';
      hoodies.forEach((h, i) => {
        const btn = document.createElement('button');
        btn.title = h.name; btn.className = `w-8 h-8 ${h.color || 'bg-white'} border-2 border-white/20 hover:border-white transition`;
        if (i === activeHoodie) btn.classList.add('border-white');
        btn.addEventListener('click', () => {
          activeHoodie = i;
          hoodieColorsContainer.querySelectorAll('button').forEach((b) => b.classList.remove('border-white'));
          btn.classList.add('border-white');
          if (hoodieName) hoodieName.textContent = h.name;
          renderGallery(getComboImages());
          updateDisplayedPrice();
        });
        hoodieColorsContainer.appendChild(btn);
      });
    };
    skullBlock.style.display = 'block';
    if (skullName) skullName.textContent = data.skullOptions[0]?.name || 'N/A';
    data.skullOptions.forEach((s, i) => {
      const btn = document.createElement('button');
      const thumbSrc = useSecondaryThumbnails ? getSkullThumbnail(s) : '';
      btn.title = s.name;
      btn.className = useSecondaryThumbnails
        ? 'w-16 h-16 border-2 border-white/20 hover:border-white transition bg-neutral-900 bg-contain bg-center bg-no-repeat'
        : `w-8 h-8 ${s.color || 'bg-white'} border-2 border-white/20 hover:border-white transition`;
      if (thumbSrc) btn.style.backgroundImage = `url("${thumbSrc}")`;
      if (i === 0) btn.classList.add('border-white');
      btn.addEventListener('click', () => {
        activeSkull = i; activeHoodie = 0;
        skullColorsContainer.querySelectorAll('button').forEach((b) => b.classList.remove('border-white'));
        btn.classList.add('border-white');
        if (skullName) skullName.textContent = s.name;
        renderHoodies(); renderGallery(getComboImages()); updateDisplayedPrice();
      });
      skullColorsContainer.appendChild(btn);
    });
    renderHoodies(); renderGallery(getComboImages());

  } else if (data.colors?.length) {
    if (hoodieName) hoodieName.textContent = data.colors[0].name;
    renderGallery(getImagesForColor(data.colors[0]));
    data.colors.forEach((c, i) => {
      const btn = document.createElement('button');
      btn.title = c.name; btn.className = `w-8 h-8 ${c.color} border-2 border-white/20 hover:border-white transition`;
      if (i === 0) btn.classList.add('border-white');
      btn.addEventListener('click', () => {
        activeColor = i;
        if (hoodieName) hoodieName.textContent = c.name;
        hoodieColorsContainer.querySelectorAll('button').forEach((b) => b.classList.remove('border-white'));
        btn.classList.add('border-white');
        renderGallery(getImagesForColor(c));
        updateDisplayedPrice();
      });
      hoodieColorsContainer.appendChild(btn);
    });
  } else {
    if (hoodieName) hoodieName.textContent = 'N/A';
    skullBlock.style.display = 'none';
    renderGallery(fallbackImages);
  }

  // ── Sizes ─────────────────────────────────────────────────────
  if (sizeBlock && sizeName && sizesContainer) {
    const sizes = Array.isArray(data.sizes) ? data.sizes : [];
    sizesContainer.innerHTML = '';
    if (sizes.length) {
      sizeBlock.style.display = 'block';
      activeSize = 0;
      sizeName.textContent = sizes[0];
      sizes.forEach((s, i) => {
        const btn = document.createElement('button');
        btn.textContent = s; btn.className = 'border border-white/20 p-2 hover:bg-white/10 transition';
        if (i === 0) btn.classList.add('bg-white', 'text-black', 'font-bold');
        btn.addEventListener('click', () => {
          activeSize = i; sizeName.textContent = s;
          sizesContainer.querySelectorAll('button').forEach((b) => b.classList.remove('bg-white', 'text-black', 'font-bold'));
          btn.classList.add('bg-white', 'text-black', 'font-bold');
          updateDisplayedPrice();
        });
        sizesContainer.appendChild(btn);
      });
      updateDisplayedPrice();
    } else {
      sizeBlock.style.display = 'none';
      sizeName.textContent = 'OS';
      activeSize = 0;
    }
  }

  updateDisplayedPrice();

  // ── Details ───────────────────────────────────────────────────
  if (detailsList) {
    detailsList.innerHTML = '';
    (data.details || []).forEach((d) => {
      const li = document.createElement('li'); li.textContent = d; detailsList.appendChild(li);
    });
  }

  // ── Add to cart ───────────────────────────────────────────────
  const addBtn = el('product-add-to-cart');
  if (addBtn && window.Cart?.add) {
    addBtn.onclick = () => {
      const selectedHoodie = hoodieColorsContainer?.querySelector('button.border-white');
      const selectedSkull = skullColorsContainer?.querySelector('button.border-white');
      const selectedSize = sizesContainer?.querySelector('button.bg-white');
      const colorLabel = selectedHoodie?.title;
      const skullLabelVal = selectedSkull?.title;
      const sizeLabel = selectedSize?.textContent;
      const priceCents = Math.round(Cart.getPriceForSize(data, sizeLabel, { skull: skullLabelVal, color: colorLabel }) * 100);
      Cart.add({
        id: data.id, title: data.title, priceCents, qty: 1,
        color: colorLabel, skull: skullLabelVal, size: sizeLabel,
        categories: data.categories,
        keywords: data.keywords,
        image: mainImg?.src || data.images?.[0],
      });
      Cart.open();
    };
  }

  // ── Wishlist button ───────────────────────────────────────────
  const wishlistBtn = el('product-wishlist-toggle');
  if (wishlistBtn) {
    wishlistBtn.onclick = async () => {
      const changed = await window.toggleWishlistProduct(data.id);
      if (changed) window.updateProductWishlistButton();
    };
  }
  window.updateProductWishlistButton();
  renderRelatedProducts(data);
}

// ── Deck Product Page (Skateboard Build Configurator) ─────────
function renderDeck(key) {
  console.log('renderDeck called with key:', key);
  const data = PRODUCTS.find((p) => p.id === key && p.productType === 'deck');
  console.log('Found deck product:', data);
  if (!data) {
    // Fallback to regular product page if not a deck
    console.log('Falling back to renderProduct');
    renderProduct(key);
    return;
  }

  const el = (id) => document.getElementById(id);
  const titleEl = el('deck-title');
  const priceEl = el('deck-price');
  const descEl = el('deck-description');
  const badgeEl = el('deck-badge');
  const mainImg = el('deck-main-image');
  const deckViewport = el('deck-main-image-viewport');
  const thumbs = el('deck-thumbs');
  const thumbsPrev = el('deck-thumbs-prev');
  const thumbsNext = el('deck-thumbs-next');
  const detailsList = el('deck-details-list');

  // NOTE: Actively cleanse and strip any template-level white background classes (such as bg-white) 
  // on the skateboard deck viewport container or the deck photo graphics itself.
  if (mainImg) {
    mainImg.classList.remove('bg-white');
    mainImg.style.backgroundColor = 'transparent';
  }
  if (deckViewport) {
    deckViewport.classList.remove('bg-white');
    deckViewport.style.backgroundColor = 'transparent';
  }

  // Build configuration state
  let activeBuild = 0;
  let activeGrip = 0;
  let activeTruck = 0;
  let activeWheel = 0;
  const selectedAccessories = new Set();
  let currentImages = [];
  let activeImageIndex = 0;

  // Get current build option
  const getCurrentBuild = () => data.skullOptions?.[activeBuild];
  const getCurrentGrip = () => getCurrentBuild()?.hoodies?.[activeGrip];
  const getCurrentTruck = () => getCurrentBuild()?.truckOptions?.[activeTruck];
  const getCurrentWheel = () => getCurrentBuild()?.wheelOptions?.[activeWheel];
  const getAccessoryOptions = () => Array.isArray(data.accessoryOptions) ? data.accessoryOptions : [];
  const canApplyGripAddon = () => getCurrentBuild()?.name === 'Deck + Grip';
  const canFullyAssemble = () => getCurrentBuild()?.name === 'Complete';
  const hasAccessory = (id) => selectedAccessories.has(id);

  // Calculate total price
  const calculatePrice = () => {
    const basePrice = parseFloat(data.price.replace('$', ''));
    const build = getCurrentBuild();
    const grip = getCurrentGrip();
    const truck = getCurrentTruck();
    const wheel = getCurrentWheel();
    
    let total = basePrice + (build?.priceAdjustment || 0);
    if (grip?.priceAdjustment) total += grip.priceAdjustment;
    if (truck?.priceAdjustment) total += truck.priceAdjustment;
    if (wheel?.priceAdjustment) total += wheel.priceAdjustment;
    getAccessoryOptions().forEach((option) => {
      if (hasAccessory(option.id)) total += option.priceAdjustment || 0;
    });
    
    return total.toFixed(2);
  };

  // Update price display
  const updatePrice = () => {
    if (priceEl) priceEl.textContent = `$${calculatePrice()}`;
  };

  const getGalleryImages = () => {
    if (Array.isArray(data.images) && data.images.length) return data.images;
    const gripImages = getCurrentGrip()?.images;
    return Array.isArray(gripImages) ? gripImages : [];
  };

  // Render gallery with sync, nav buttons, and swipe support
  const SWIPE_MIN = 36, SWIPE_MAX_V = 48, SWIPE_MAX_MS = 450;
  let swipePointerId = null, swipeStartX = 0, swipeStartY = 0, swipeDeltaX = 0, swipeDeltaY = 0, swipeStartTime = 0;
  let suppressClick = false;

  const syncActiveImage = () => {
    const total = currentImages.length;
    if (!total) {
      if (mainImg) mainImg.src = '';
      if (thumbsPrev) thumbsPrev.disabled = true;
      if (thumbsNext) thumbsNext.disabled = true;
      return;
    }
    activeImageIndex = Math.max(0, Math.min(activeImageIndex, total - 1));
    if (mainImg) {
      mainImg.src = currentImages[activeImageIndex];
      queueBackgroundCutout(mainImg, currentImages[activeImageIndex], { force: true });
    }
    if (thumbs) {
      thumbs.querySelectorAll('img').forEach((t, i) => {
        t.classList.toggle('border-white', i === activeImageIndex);
      });
      // ensure newly added thumbs have background stripped
      thumbs.querySelectorAll('img').forEach((img) => {
        img.classList.remove('bg-white');
        img.style.backgroundColor = 'transparent';
        queueBackgroundCutout(img, img.src, { force: true });
      });
    }
    if (thumbsPrev) thumbsPrev.disabled = total <= 1 || activeImageIndex <= 0;
    if (thumbsNext) thumbsNext.disabled = total <= 1 || activeImageIndex >= total - 1;
  };

  const goPrev = () => { if (activeImageIndex > 0) { activeImageIndex--; syncActiveImage(); } };
  const goNext = () => { if (activeImageIndex < currentImages.length - 1) { activeImageIndex++; syncActiveImage(); } };

  const renderGallery = (images) => {
    currentImages = images || [];
    if (activeImageIndex >= currentImages.length) activeImageIndex = 0;
    // build thumbs markup
    if (thumbs) {
      thumbs.innerHTML = currentImages.map((src, i) => `
        <img src="${src}" alt="Deck ${i + 1}" class="border border-white/10 cursor-pointer hover:border-white transition ${i === activeImageIndex ? 'border-white' : ''}" data-index="${i}">
      `).join('');
      thumbs.querySelectorAll('img').forEach((img) => {
        img.classList.remove('bg-white');
        img.style.backgroundColor = 'transparent';
        queueBackgroundCutout(img, img.src, { force: true });
        img.addEventListener('click', () => {
          activeImageIndex = parseInt(img.dataset.index);
          syncActiveImage();
        });
      });
    }

    // ensure main image and buttons reflect state
    syncActiveImage();
  };

  if (thumbsPrev) thumbsPrev.onclick = goPrev;
  if (thumbsNext) thumbsNext.onclick = goNext;

  // Swipe handling on deck viewport (non-zoom scenario)
  if (deckViewport) {
    deckViewport.onpointerdown = (e) => {
      if (e.button !== 0 || e.target?.closest('#deck-thumbs-prev, #deck-thumbs-next')) return;
      swipePointerId = e.pointerId; swipeStartX = e.clientX; swipeStartY = e.clientY;
      swipeDeltaX = 0; swipeDeltaY = 0; swipeStartTime = Date.now();
      try { deckViewport.setPointerCapture(e.pointerId); } catch (_) {}
    };
    deckViewport.onpointermove = (e) => {
      if (swipePointerId === null || e.pointerId !== swipePointerId) return;
      swipeDeltaX = e.clientX - swipeStartX; swipeDeltaY = e.clientY - swipeStartY;
    };
    const finishDeckSwipe = (e) => {
      if (swipePointerId === null || e?.pointerId !== swipePointerId) return;
      const elapsed = Date.now() - swipeStartTime;
      const isSwipe = Math.abs(swipeDeltaX) >= SWIPE_MIN && Math.abs(swipeDeltaY) <= SWIPE_MAX_V && elapsed <= SWIPE_MAX_MS;
      if (isSwipe) { suppressClick = true; swipeDeltaX < 0 ? goNext() : goPrev(); requestAnimationFrame(() => { suppressClick = false; }); }
      try { deckViewport.releasePointerCapture(e.pointerId); } catch (_) {}
      swipePointerId = null;
    };
    deckViewport.onpointerup = finishDeckSwipe;
    deckViewport.onpointercancel = finishDeckSwipe;
    deckViewport.onclick = (e) => {
      if (e.target?.closest('#deck-thumbs-prev, #deck-thumbs-next')) return;
      if (suppressClick) return;
      // no zoom behavior for decks — clicks on main image do nothing special
    };
  }

  // Populate header
  if (titleEl) titleEl.textContent = data.title;
  if (badgeEl) {
    badgeEl.textContent = data.badge || '';
    badgeEl.style.display = data.badge ? 'inline-block' : 'none';
  }
  if (descEl) descEl.textContent = data.description || data.keywords || '';

  // Render build options
  const buildContainer = el('deck-build-options');
  if (buildContainer && data.skullOptions) {
    buildContainer.innerHTML = data.skullOptions.map((build, i) => `
      <button class="build-option-btn px-3 py-3 sm:px-4 sm:py-4 border ${i === 0 ? 'border-white bg-white/10' : 'border-white/20 hover:border-white/50'} text-left transition text-sm" data-build="${i}">
        <p class="font-semibold text-white">${build.name}</p>
        <p class="text-sm text-gray-400">${build.description || ''}</p>
        <p class="text-sm text-white mt-1">${build.priceAdjustment > 0 ? `+$${build.priceAdjustment}` : 'Included'}</p>
      </button>
    `).join('');

    buildContainer.querySelectorAll('.build-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBuild = parseInt(btn.dataset.build);
        activeGrip = 0;
        activeTruck = 0;
        activeWheel = 0;
        if (!canApplyGripAddon()) selectedAccessories.delete('apply-griptape');
        
        // Update UI
        buildContainer.querySelectorAll('.build-option-btn').forEach((b) => {
          b.classList.remove('border-white', 'bg-white/10');
          b.classList.add('border-white/20');
        });
        btn.classList.remove('border-white/20');
        btn.classList.add('border-white', 'bg-white/10');
        
        renderGripOptions();
        renderTruckOptions();
        renderWheelOptions();
        renderAccessoryOptions();
        updatePrice();
      });
    });
  }

  // Render grip tape options
  const gripSection = el('deck-grip-section');
  const gripContainer = el('deck-grip-options');
  const renderGripOptions = () => {
    const build = getCurrentBuild();
    const grips = build?.hoodies || [];
    const isComplete = build?.name === 'Complete';
    
    if (gripSection) {
      gripSection.style.display = (build?.name !== 'Deck Only') ? 'block' : 'none';
    }
    
    if (gripContainer && grips.length) {
      gripContainer.innerHTML = grips.map((grip, i) => `
        <button class="grip-option-btn px-3 py-2 sm:px-4 border ${i === activeGrip ? 'border-white bg-white/10' : 'border-white/20 hover:border-white/50'} text-sm transition" data-grip="${i}">
          <span class="inline-block w-4 h-4 rounded ${grip.color} mr-2 border border-white/30"></span>
          ${grip.name}
          ${grip.priceAdjustment > 0 ? `<span class="text-gray-400 ml-1">+$${grip.priceAdjustment}</span>` : ''}
        </button>
      `).join('');

      gripContainer.querySelectorAll('.grip-option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeGrip = parseInt(btn.dataset.grip);
          gripContainer.querySelectorAll('.grip-option-btn').forEach((b) => {
            b.classList.remove('border-white', 'bg-white/10');
            b.classList.add('border-white/20');
          });
          btn.classList.remove('border-white/20');
          btn.classList.add('border-white', 'bg-white/10');
          updatePrice();
        });
      });
    }
  };

  // Render truck options
  const truckSection = el('deck-truck-section');
  const truckContainer = el('deck-truck-options');
  const renderTruckOptions = () => {
    const build = getCurrentBuild();
    const trucks = build?.truckOptions || [];
    
    if (truckSection) {
      truckSection.style.display = (build?.name === 'Complete') ? 'block' : 'none';
    }
    
    if (truckContainer && trucks.length) {
      const selectedTruck = trucks[activeTruck] || trucks[0];
      truckContainer.innerHTML = `
        <div class="border border-white/15 bg-white/[0.02] p-4 space-y-3">
          <label for="deck-truck-select" class="block text-[11px] uppercase tracking-[0.28em] text-white/55">Choose Truck</label>
          <select id="deck-truck-select" class="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:border-white outline-none">
            ${trucks.map((truck, i) => `
              <option value="${i}" ${i === activeTruck ? 'selected' : ''}>
                ${truck.name}${truck.priceAdjustment > 0 ? ` (+$${truck.priceAdjustment})` : ''}
              </option>
            `).join('')}
          </select>
        </div>
        ${selectedTruck ? `
          <div class="border border-white/15 bg-white/[0.03] p-4 flex items-start gap-3">
            <span class="inline-block w-4 h-4 rounded ${selectedTruck.color} mt-1 border border-white/30"></span>
            <div class="space-y-1">
              <p class="text-sm font-semibold text-white">${selectedTruck.name}</p>
              <p class="text-xs uppercase tracking-[0.24em] text-white/55">${selectedTruck.priceAdjustment > 0 ? `+$${selectedTruck.priceAdjustment}` : 'Included'}</p>
            </div>
          </div>
        ` : ''}
      `;

      const truckSelect = truckContainer.querySelector('#deck-truck-select');
      if (truckSelect) {
        truckSelect.addEventListener('change', () => {
          activeTruck = parseInt(truckSelect.value, 10);
          renderTruckOptions();
          updatePrice();
        });
      }
    }
  };

  // Render wheel options
  const wheelSection = el('deck-wheel-section');
  const wheelContainer = el('deck-wheel-options');
  const groupWheelOptions = (wheels) => {
    const groups = new Map();
    wheels.forEach((wheel, index) => {
      const groupName = wheel.name.startsWith('Blank ')
        ? 'Blank'
        : wheel.name.startsWith('OJ ')
          ? 'OJ'
          : wheel.name.startsWith('Ricta ')
            ? 'Ricta'
            : wheel.name.startsWith('Spitfire ')
              ? 'Spitfire'
              : wheel.name.startsWith('BoardPusher ')
                ? 'BoardPusher'
                : 'Other';
      if (!groups.has(groupName)) groups.set(groupName, []);
      groups.get(groupName).push({ ...wheel, index });
    });
    return Array.from(groups.entries());
  };
  const renderWheelOptions = () => {
    const build = getCurrentBuild();
    const wheels = build?.wheelOptions || [];
    
    if (wheelSection) {
      wheelSection.style.display = (build?.name === 'Complete') ? 'block' : 'none';
    }
    
    if (wheelContainer && wheels.length) {
      const groupedWheels = groupWheelOptions(wheels);
      const selectedWheel = wheels[activeWheel] || wheels[0];
      wheelContainer.innerHTML = `
        <div class="border border-white/15 bg-white/[0.02] p-4 space-y-3">
          <label for="deck-wheel-select" class="block text-[11px] uppercase tracking-[0.28em] text-white/55">Choose Wheel Set</label>
          <select id="deck-wheel-select" class="w-full bg-black border border-white/20 px-4 py-3 text-sm text-white focus:border-white outline-none">
            ${groupedWheels.map(([groupName, entries]) => `
              <optgroup label="${groupName}">
                ${entries.map((wheel) => `
                  <option value="${wheel.index}" ${wheel.index === activeWheel ? 'selected' : ''}>
                    ${wheel.name}${wheel.priceAdjustment > 0 ? ` (+$${wheel.priceAdjustment})` : ''}
                  </option>
                `).join('')}
              </optgroup>
            `).join('')}
          </select>
        </div>
        ${selectedWheel ? `
          <div class="border border-white/15 bg-white/[0.03] p-4 flex items-start gap-3">
            <svg class="inline-block w-4 h-4 mt-1 flex-shrink-0" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8" cy="8" r="7.5" fill="${selectedWheel.colorValue}"/>
              <circle cx="8" cy="8" r="4" fill="#0d0d0d"/>
            </svg>
            <div class="space-y-1">
              <p class="text-sm font-semibold text-white">${selectedWheel.name}</p>
              <p class="text-xs uppercase tracking-[0.24em] text-white/55">${selectedWheel.priceAdjustment > 0 ? `+$${selectedWheel.priceAdjustment}` : 'Included'}</p>
            </div>
          </div>
        ` : ''}
      `;

      const wheelSelect = wheelContainer.querySelector('#deck-wheel-select');
      if (wheelSelect) {
        wheelSelect.addEventListener('change', () => {
          activeWheel = parseInt(wheelSelect.value, 10);
          renderWheelOptions();
          updatePrice();
        });
      }
    }
  };

  // Render accessory options
  const accessorySection = el('deck-accessory-section');
  const accessoryContainer = el('deck-accessory-options');

  const renderAccessoryOptions = () => {
    const accessoryOptions = getAccessoryOptions();
    const visibleOptions = accessoryOptions.filter((option) => {
      if (option.id === 'apply-griptape') return canApplyGripAddon();
      if (option.id === 'fully-assembled') return canFullyAssemble();
      return true;
    });

    if (!canApplyGripAddon()) {
      selectedAccessories.delete('apply-griptape');
    }
    if (!canFullyAssemble()) {
      selectedAccessories.delete('fully-assembled');
    }

    if (accessorySection) {
      accessorySection.style.display = visibleOptions.length ? 'block' : 'none';
    }

    if (accessoryContainer) {
      accessoryContainer.innerHTML = visibleOptions.map((option) => `
        <button class="deck-accessory-option-btn px-3 py-2 sm:px-4 border ${hasAccessory(option.id) ? 'border-white bg-white/10' : 'border-white/20 hover:border-white/50'} text-sm transition" data-accessory="${option.id}">
          ${option.name}
          ${option.priceAdjustment > 0 ? `<span class="text-gray-400 ml-1">+$${option.priceAdjustment}</span>` : ''}
        </button>
      `).join('');

      accessoryContainer.querySelectorAll('.deck-accessory-option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const { accessory: accessoryId } = btn.dataset;
          if (hasAccessory(accessoryId)) {
            selectedAccessories.delete(accessoryId);
          } else {
            selectedAccessories.add(accessoryId);
          }
          renderAccessoryOptions();
          updatePrice();
        });
      });
    }
  };

  // Initialize
  renderGripOptions();
  renderTruckOptions();
  renderWheelOptions();
  renderAccessoryOptions();
  updatePrice();
  renderGallery(getGalleryImages());

  // Details
  if (detailsList) {
    detailsList.innerHTML = '';
    (data.details || []).forEach((d) => {
      const li = document.createElement('li'); li.textContent = d; detailsList.appendChild(li);
    });
  }

  // Add to cart
  const addBtn = el('deck-add-to-cart');
  if (addBtn) {
    addBtn.onclick = () => {
      if (!window.Cart?.add) {
        // Try again after a short delay in case Cart is still loading
        setTimeout(() => addBtn.onclick(), 100);
        return;
      }
      const build = getCurrentBuild();
      const grip = getCurrentGrip();
      const truck = getCurrentTruck();
      const wheel = getCurrentWheel();
      const buildName = build?.name || '';
      const gripName = grip?.name || '';
      const truckName = truck?.name || '';
      const wheelName = wheel?.name || '';
      // Build configuration description
      const configParts = [buildName];
      if (gripName) configParts.push(gripName);
      if (truckName) configParts.push(truckName);
      if (wheelName) configParts.push(wheelName);
      if (hasAccessory('apply-griptape')) {
        configParts.push('Apply Griptape');
      }
      if (hasAccessory('fully-assembled')) {
        configParts.push('Fully Assembled');
      }
      getAccessoryOptions().forEach((option) => {
        if (option.id !== 'apply-griptape' && option.id !== 'fully-assembled' && hasAccessory(option.id)) configParts.push(option.name);
      });
      const configDescription = configParts.join(' + ');
      const priceCents = Math.round(parseFloat(calculatePrice()) * 100);
      window.Cart.add({
        id: data.id,
        title: data.title,
        priceCents,
        qty: 1,
        color: configDescription,
        size: '',
        categories: data.categories,
        keywords: data.keywords,
        image: mainImg?.src || data.images?.[0],
      });
      window.Cart.open();
    };
  }

  // Navigation buttons
  if (thumbsPrev) thumbsPrev.onclick = () => {
    activeImageIndex = Math.max(0, activeImageIndex - 1);
    renderGallery(currentImages);
  };
  if (thumbsNext) thumbsNext.onclick = () => {
    activeImageIndex = Math.min(currentImages.length - 1, activeImageIndex + 1);
    renderGallery(currentImages);
  };
}

window.renderDeck = renderDeck;

// ── Lookbook ──────────────────────────────────────────────────
const lookbookData = {
  'lookbook-1': { 
    title: 'GENKI TWO-FACED - Split', 
    image: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1762066135/WtBAmJy_nidtmq.webp', 
    caption: 'Genki Tour Hoodie', 
    linkedProduct: 'genki-two-faced-hoodie' },

  'lookbook-2': { 
    title: 'Genki Skull - Street Essentials', 
    image: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1762748940/I0P8IHJ_oxbf46.webp', 
    caption: 'In the thick of it all with the Genki Skull Hoodie.', 
    linkedProduct: 'genki-skull-hoodie' },
  'lookbook-3': { 
    title: 'Genki Sakura - Cargo Focus', 
    image: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1762748935/0AA3u2l_iwzzvt.webp', 
    caption: 'Sporty and utility look centered around the Genki Sport Fleece Joggers.', 
    linkedProduct: 'genki-sakura-hoodie' },
  'lookbook-4': {
    title: 'Rosebush Essential Tee',
    image: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774986213/IMG_6041_wzbbcb.webp',
    caption: 'Out and about in the Rosebush Essential Tee.',
    linkedProduct: 'essentials-tee',
    imageFit: 'contain',
    imagePosition: 'top center',
    imageBackground: '#0d0d0d'
  },
  

  'lookbook-5': {
    type: 'drawing-board',
    title: 'First Ad I Took Somewhat Seriously',
    image: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774988228/image_ult8ty.webp',
    caption: 'I remember throwing this together to advertise the Shinobi stuff when I first came up with it, way back when. I was so proud of how it turned out, haha. Not bad work, really but, like, if you look at the hand on the jacket, I actually drew that in myself.',
    linkedSearch: 'Genki Shinobi',
    linkedLabel: 'Shop the concept'
  },
  // 'lookbook-6': {
  //   type: 'on-the-way',
  //   title: 'Sample Pack Landing',
  //   image: 'https://example.com/packing-shot.webp',
  //   caption: 'Factory sample photos and package details before launch.',
  //   linkedHref: '#new',
  //   linkedLabel: 'See update'
  // },
};

function getLookType(item) {
  if (item?.type === 'drawing-board' || item?.type === 'on-the-way') return item.type;
  return 'shop-fit';
}

function getLookCardLabel(item) {
  const type = getLookType(item);
  if (type === 'drawing-board') return 'Drawing Board';
  if (type === 'on-the-way') return 'On the way';
  return 'Lookbook';
}

function getLookAction(item) {
  const type = getLookType(item);
  if (type === 'drawing-board') {
    const href = item?.linkedProduct
      ? `/products/${encodeURIComponent(item.linkedProduct)}`
      : item?.linkedSearch
        ? `/shop.html?q=${encodeURIComponent(item.linkedSearch)}`
        : item?.linkedHref || '';
    return {
      href,
      cardLabel: item?.linkedLabel || 'Shop the concept',
      buttonLabel: item?.linkedLabel || 'Shop the Concept'
    };
  }
  if (type === 'on-the-way') {
    return {
      href: item?.linkedHref || '',
      cardLabel: item?.linkedLabel || 'See update',
      buttonLabel: item?.linkedLabel || 'See Update'
    };
  }
  return {
    href: item?.linkedProduct ? `/products/${encodeURIComponent(item.linkedProduct)}` : '',
    cardLabel: item?.linkedLabel || 'Shop the fit',
    buttonLabel: item?.linkedLabel || 'View Product'
  };
}

function getLookImageFit(item) {
  return item?.imageFit === 'contain' ? 'object-contain' : 'object-cover';
}

function getLookImageStyle(item, extras = '') {
  const styles = [];
  if (item?.imagePosition) styles.push(`object-position:${item.imagePosition}`);
  if (item?.imageBackground) styles.push(`background:${item.imageBackground}`);
  if (extras) styles.push(extras);
  return styles.join(';');
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// NOTE: Lookbook background constraints can still be overridden using lookbookData configuration fields.
function renderHomeLookbook() {
  const grid = document.getElementById('home-lookbook-grid');
  if (!grid) return;

  const looks = shuffleArray(Object.entries(lookbookData)).slice(0, 4);
  const slotClasses = [
    'col-span-2 row-span-2 overflow-hidden',
    'col-span-2 overflow-hidden',
    'overflow-hidden',
    'overflow-hidden'
  ];
  const imageStyles = [
    'max-height:70vh;',
    'max-height:40vh;',
    '',
    ''
  ];

  grid.innerHTML = looks.map(([key, item], index) => `
    <div class="${slotClasses[index] || 'overflow-hidden'}">
      <a href="lookbook-main.html#${key}" class="group block h-full">
        <img
          src="${item.image}"
          alt="${item.caption || item.title}"
          class="w-full h-full ${getLookImageFit(item)} transition-transform duration-300 cursor-pointer group-hover:scale-[1.02]"
          style="${getLookImageStyle(item, imageStyles[index] || '')}"
          loading="lazy"
        >
      </a>
    </div>
  `).join('');
}

function renderLookbookMain() {
  const grid = document.getElementById('lookbook-main-grid');
  if (!grid) return;
  grid.innerHTML = '';
  Object.entries(lookbookData).forEach(([key, item]) => {
    const action = getLookAction(item);
    const card = document.createElement('a');
    card.href = `#${key}`;
    card.className = 'look-main-card group block hover:border-white transition';
    card.dataset.key = key;
    card.innerHTML = `
      <div class="relative overflow-hidden" style="${item.imageBackground ? `background:${item.imageBackground}` : ''}">
        <img src="${item.image}" alt="${item.caption || item.title}" class="w-full h-auto ${getLookImageFit(item)} transition duration-300 group-hover:scale-[1.03] group-hover:brightness-110" style="${getLookImageStyle(item)}">
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
      </div>
      <div class="p-4 space-y-1">
        <p class="text-xs uppercase tracking-[0.3em] text-white/50">${getLookCardLabel(item)}</p>
        <h3 class="text-lg font-semibold">${item.title}</h3>
        <p class="text-sm text-gray-400">${item.caption || 'View look'}</p>
        ${action.href ? `<span class="inline-flex items-center text-xs uppercase tracking-[0.25em] text-white/70 mt-2">${action.cardLabel}</span>` : ''}
      </div>`;
    grid.appendChild(card);
  });
}

window.renderHomeLookbook = renderHomeLookbook;

function renderLook(key) {
  const data = lookbookData[key];
  if (!data) return;
  const img = document.getElementById('look-main-image');
  const titleEl = document.getElementById('look-title');
  const captionEl = document.getElementById('look-caption');
  const linkedBtn = document.getElementById('look-linked-product');
  const action = getLookAction(data);
  if (img) {
    img.src = data.image;
    img.classList.remove('object-cover', 'object-contain');
    img.classList.add('object-contain');
    img.style.objectPosition = data.imagePosition || '';
    img.style.background = data.imageBackground || '';
  }
  if (titleEl) titleEl.textContent = data.title;
  if (captionEl) captionEl.textContent = data.caption;
  if (linkedBtn) {
    if (action.href) {
      linkedBtn.href = action.href.startsWith('#') ? `index.html${action.href}` : action.href;
      linkedBtn.textContent = action.buttonLabel;
      linkedBtn.style.display = 'inline-block';
      linkedBtn.onclick = action.href.startsWith('/products/') ? () => {
        try {
          sessionStorage.setItem('lastCollectionHash', window.location.hash || '#lookbook-main');
          sessionStorage.setItem('lastCollectionUrl', window.location.href);
        } catch (e) {}
      } : null;
    } else {
      linkedBtn.style.display = 'none';
      linkedBtn.onclick = null;
    }
  }
}