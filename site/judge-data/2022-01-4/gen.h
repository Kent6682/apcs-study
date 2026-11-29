// P = {seed, n, k, mode, maxH, a}
// mode 0: heights at random in [1, maxH]; widths at random, their sum about a per
//         cent of n (at least 1 each).
// mode 1: a wall built for the posters: at height `level` (about maxH / 2) there is
//         a run of tall boards for every poster, each exactly as wide as its poster
//         or a little wider, with low boards between; then extra runs that are too
//         narrow, some of them even taller. a = how many per cent of the fence the
//         posters take.
// mode 2: like mode 1, but the runs come in the wrong order for the posters (widest
//         last), so the level of the runs cannot be reached.
// mode 3: all boards the same height maxH.
// mode 4: heights fall from left to right, from maxH down to about 1.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], maxH = P[4], a = P[5];
  long long* h = new long long[n];
  long long* w = new long long[k];

  // widths: k positive numbers with sum about a% of n
  long long budget = n * a / 100;
  if (budget < k) budget = k;
  if (budget > n) budget = n;
  for (long long i = 0; i < k; i++) w[i] = 1;
  long long spare = budget - k;
  for (long long i = 0; i < k && spare > 0; i++) {
    long long take = (i == k - 1) ? spare : pick(0, 2 * spare / (k - i));
    if (take > spare) take = spare;
    w[i] += take;
    spare -= take;
  }

  if (mode == 0) {
    for (long long i = 0; i < n; i++) h[i] = pick(1, maxH);
  } else if (mode == 3) {
    for (long long i = 0; i < n; i++) h[i] = maxH;
  } else if (mode == 4) {
    for (long long i = 0; i < n; i++) { h[i] = maxH - (maxH - 1) * i / (n > 1 ? n - 1 : 1) + pick(0, 3); if (h[i] > maxH) h[i] = maxH; }
  } else {
    long long level = maxH / 2 + 1;
    for (long long i = 0; i < n; i++) h[i] = pick(1, level - 1);          // low everywhere first
    long long gaps = n - budget;                                           // boards not under a run
    long long at = 0;
    for (long long q = 0; q < k; q++) {
      long long i = (mode == 2) ? (k - 1 - q) : q;                         // mode 2: runs in reverse order
      long long skip = (gaps > 0) ? pick(1, 2 * gaps / (k - q + 1) + 1) : 0;
      if (skip > gaps) skip = gaps;
      if (q > 0 && skip == 0 && gaps > 0) skip = 1;
      at += skip; gaps -= skip;
      for (long long j = 0; j < w[i] && at < n; j++) h[at++] = pick(level, maxH);
    }
    // narrow but very tall spikes in what is left
    for (long long t = 0; t < k && at + 2 < n; t++) { long long p = pick(at, n - 1); h[p] = maxH; }
  }

  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(h[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < k; i++) { out += std::to_string(w[i]); out += (i + 1 < k ? ' ' : '\n'); }
  delete[] h; delete[] w;
}
