// P = {seed, m, mode, letters, pairPermille, maxLen}
// Writes m different strings over the first `letters` letters, in random order.
// mode 0: lengths 10 and 20 only. A pair is a string T of length 10 with
//         A + T + A, where A has length 5.
// mode 1: any lengths up to maxLen. A pair is T with A + T + A for a random A.
// In both modes pairPermille says how many strings per thousand are built as one
// of a pair; the rest are single strings, and some of those are near misses
// (A + T + B with B one letter away from A, or with T missing from the tube).
// mode 2: every string a^i b^j with i + j <= maxLen (as many as m allows): few
//         letters, so a great many pairs arise by themselves.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long m = P[1], mode = P[2], letters = P[3], pairPm = P[4], maxLen = P[5];

  std::string* list = new std::string[m + 4];
  long long count = 0;
  // an open-addressing table of string hashes, to keep the strings different
  long long cap = 1;
  while (cap < 4 * (m + 4)) cap *= 2;
  unsigned long long* table = new unsigned long long[cap];
  for (long long i = 0; i < cap; i++) table[i] = 0;
  auto add = [&](const std::string& t) -> bool {
    unsigned long long h = 1469598103934665603ULL;
    for (unsigned char c : t) { h ^= c; h *= 1099511628211ULL; }
    if (h == 0) h = 1;
    long long at = (long long)(h & (unsigned long long)(cap - 1));
    while (table[at] != 0) { if (table[at] == h) return false; at = (at + 1) & (cap - 1); }
    if (count >= m) return false;
    table[at] = h;
    list[count++] = t;
    return true;
  };
  auto word = [&](long long len) { std::string t; for (long long i = 0; i < len; i++) t += (char)('a' + pick(0, letters - 1)); return t; };

  if (mode == 2) {
    for (long long total = 1; total <= maxLen && count < m; total++)
      for (long long i = 0; i <= total && count < m; i++) add(std::string((size_t)i, 'a') + std::string((size_t)(total - i), 'b'));
  }
  long long guard = 0;
  while (count < m && guard < 40 * m + 1000) {
    guard++;
    long long tLen, aLen;
    if (mode == 0) { tLen = 10; aLen = 5; }
    else { tLen = pick(1, maxLen > 2 ? maxLen - 2 : 1); aLen = pick(1, (maxLen - tLen) / 2 > 0 ? (maxLen - tLen) / 2 : 1); if (tLen + 2 * aLen > maxLen) { tLen = 1; aLen = 1; } }
    if (maxLen < 3 && mode != 0) { add(word(pick(1, maxLen))); continue; }
    std::string t = word(tLen), a = word(aLen);
    long long kind = pick(0, 999);
    if (kind < pairPm) {
      if (count + 2 > m) { add(word(mode == 0 ? (pick(0, 1) ? 10 : 20) : pick(1, maxLen))); continue; }
      add(t);              // may already be there: then the long one pairs with the old copy
      add(a + t + a);
    } else if (kind < pairPm + 150) {
      std::string b = a;   // near miss: the two ends differ in one letter
      long long at = pick(0, aLen - 1);
      b[at] = (char)('a' + (b[at] - 'a' + 1) % (letters > 1 ? letters : 2));
      if (count + 2 > m) continue;
      add(t);
      add(a + t + b);
    } else if (kind < pairPm + 300) {
      add(a + t + a);      // the middle is (most likely) not in the tube
    } else {
      add(word(mode == 0 ? (pick(0, 1) ? 10 : 20) : pick(1, maxLen)));
    }
  }

  for (long long i = count - 1; i > 0; i--) { long long j = pick(0, i); std::string tmp = list[i]; list[i] = list[j]; list[j] = tmp; }
  out += std::to_string(count) + "\n";
  for (long long i = 0; i < count; i++) { out += list[i]; out += '\n'; }
  delete[] list; delete[] table;
}
