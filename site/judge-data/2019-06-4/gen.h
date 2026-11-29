// P = {seed, m, n, mode, kinds, digits}
// The ribbon uses `kinds` colours, numbered 0 .. kinds - 1 inside the generator.
// How colour k is written:
//   digits = 0: the number k + 1 (for subtask 1 use kinds <= m).
//   digits = 1: the number 7919 k + 13 (fits an int).
//   digits >= 20: `digits` digits: all 9, except that the last 7 are k. They differ only at the end.
//   digits <= -20: |digits| digits: 1000000 + k, then all 3. They differ only at the start.
//   For |digits| >= 20, colour 0 is written as 0 and colour 1 as 10^150.
// mode 0: every cell takes a random colour.
// mode 1: 0, 1, ..., kinds - 1 again and again (kinds >= m: every window counts; kinds < m: none).
// mode 2: like mode 1, but about one cell in 2m is replaced by a random colour.
// mode 3: random orders of all the colours, one after the other.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long m = P[1], n = P[2], mode = P[3], kinds = P[4], digits = P[5];
  long long* c = new long long[n];
  if (mode == 0) {
    for (long long i = 0; i < n; i++) c[i] = pick(0, kinds - 1);
  } else if (mode == 1 || mode == 2) {
    for (long long i = 0; i < n; i++) c[i] = i % kinds;
    if (mode == 2) for (long long i = 0; i < n; i++) if (pick(1, 2 * m) == 1) c[i] = pick(0, kinds - 1);
  } else {
    long long* perm = new long long[kinds];
    for (long long k = 0; k < kinds; k++) perm[k] = k;
    for (long long i = 0; i < n; i++) {
      long long at = i % kinds;
      if (at == 0) for (long long k = kinds - 1; k >= 1; k--) { long long o = pick(0, k); long long t = perm[k]; perm[k] = perm[o]; perm[o] = t; }
      c[i] = perm[at];
    }
    delete[] perm;
  }
  long long len = digits < 0 ? -digits : digits;
  out.reserve((size_t)(n * (len >= 20 ? len + 1 : 11) + 32));
  out += std::to_string(m) + " " + std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    long long k = c[i];
    if (digits == 0) out += std::to_string(k + 1);
    else if (digits == 1) out += std::to_string(7919 * k + 13);
    else if (k == 0) out += '0';
    else if (k == 1) { out += '1'; out.append(150, '0'); }
    else if (digits > 0) {
      out.append((size_t)(len - 7), '9');
      std::string tail = std::to_string(10000000 + k);     // 8 characters; drop the leading 1
      out.append(tail, 1, 7);
    } else {
      out += std::to_string(1000000 + k);
      out.append((size_t)(len - 7), '3');
    }
    out += (i + 1 < n ? ' ' : '\n');
  }
  delete[] c;
}
