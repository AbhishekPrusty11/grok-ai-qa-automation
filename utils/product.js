function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function exactText(value) {
  return new RegExp(`^${escapeRegExp(value)}$`);
}

function productButtonSlug(productName) {
  return productName.toLowerCase().replace(/ /g, '-');
}

module.exports = { exactText, productButtonSlug };
