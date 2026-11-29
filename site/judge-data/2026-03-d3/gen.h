// P = {seed, n, k, cmax, mode}
// The cost of a pair of places comes from a hash of the pair, so the table is
// symmetric without being stored.
// mode 0: random costs in [0, cmax].
// mode 1: two districts (odd and even hash of the place). Moving inside a
//         district costs 0..3, crossing costs 40..50, so the two couriers do
//         best by each staying in one district.
static void gen(const long long* P, std::string& out) {
  unsigned long long seed = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  unsigned long long s = seed;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto mix = [&](unsigned long long x) {
    x += seed; x ^= x >> 33; x *= 0xff51afd7ed558ccdULL; x ^= x >> 33; x *= 0xc4ceb9fe1a85ec53ULL; x ^= x >> 33; return x;
  };
  long long n = P[1], k = P[2], cmax = P[3], mode = P[4];

  int* perm = new int[n];
  for (long long i = 0; i < n; i++) perm[i] = (int)i + 1;
  for (long long i = n - 1; i > 0; i--) { long long j = (long long)(rnd() % (unsigned long long)(i + 1)); int t = perm[i]; perm[i] = perm[j]; perm[j] = t; }

  out.reserve((size_t)n * (size_t)n * 3 + 100000);
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < k; i++) { out += std::to_string(perm[i]); out += (i + 1 < k ? ' ' : '\n'); }
  for (long long i = 1; i <= n; i++) {
    for (long long j = 1; j <= n; j++) {
      long long c = 0;
      if (i != j) {
        long long a = i < j ? i : j, b = i < j ? j : i;
        unsigned long long hsh = mix((unsigned long long)a * 4001ULL + (unsigned long long)b);
        if (mode == 1) {
          bool same = (mix((unsigned long long)a * 7919ULL + 13) & 1) == (mix((unsigned long long)b * 7919ULL + 13) & 1);
          c = same ? (long long)(hsh % 4) : 40 + (long long)(hsh % 11);
        } else {
          c = (long long)(hsh % (unsigned long long)(cmax + 1));
        }
      }
      if (j > 1) out += ' ';
      out += std::to_string(c);
    }
    out += '\n';
  }
  delete[] perm;
}
