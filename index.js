"use strict";
function cosineSimilarity(a, b) {
  if (a.length !== b.length) throw new Error('Vectors must have same length');
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i]*b[i]; normA += a[i]*a[i]; normB += b[i]*b[i]; }
  const d = Math.sqrt(normA) * Math.sqrt(normB);
  return d === 0 ? 0 : dot / d;
}
function euclideanDistance(a, b) {
  if (a.length !== b.length) throw new Error('Vectors must have same length');
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += (a[i]-b[i])**2;
  return Math.sqrt(sum);
}
class VectorStore {
  constructor() { this._items = []; }
  add(key, vector, metadata = {}) { this._items.push({ key, vector, metadata }); }
  search(queryVector, topK = 5) {
    const scored = this._items.map(item => ({
      key: item.key, metadata: item.metadata,
      similarity: cosineSimilarity(queryVector, item.vector)
    }));
    scored.sort((a, b) => b.similarity - a.similarity);
    return scored.slice(0, topK);
  }
  get size() { return this._items.length; }
  clear() { this._items = []; }
  remove(key) { this._items = this._items.filter(i => i.key !== key); }
}
module.exports = { VectorStore, cosineSimilarity, euclideanDistance };
