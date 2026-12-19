/**
 * @file LayerCrow Type Definitions & Data Models (JSDoc)
 * Scalable type structures for e-commerce entities.
 */

/**
 * @typedef {Object} Money
 * @property {number} amount
 * @property {string} currency - ISO 4217 currency code (e.g. 'USD', 'EUR')
 */

/**
 * @typedef {Object} ProductImage
 * @property {string} id
 * @property {string} url
 * @property {string} alt
 * @property {number} [width]
 * @property {number} [height]
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} title
 * @property {string} slug
 * @property {string} description
 * @property {Money} price
 * @property {Money} [compareAtPrice]
 * @property {ProductImage[]} images
 * @property {string[]} categories
 * @property {string[]} tags
 * @property {boolean} inStock
 * @property {number} inventoryQuantity
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id
 * @property {Product} product
 * @property {number} quantity
 * @property {Object.<string, string>} [selectedOptions]
 */

/**
 * @typedef {Object} Cart
 * @property {string} id
 * @property {CartItem[]} items
 * @property {number} totalQuantity
 * @property {Money} subtotal
 * @property {Money} total
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} [name]
 * @property {string} [role]
 */

export {};
