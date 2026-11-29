// P = {seed, n, k, maxP, mode}
// The points are written in a random order. There are always more than k different positions.
// mode 0: positions at random in [0, maxP].
// mode 1: k + 1 clumps: inside a clump the points are close together (within maxP / 1000),
//         the clumps are far apart. With k stations two neighbouring clumps must share one.
// mode 2: evenly spaced from 0 to maxP.
// mode 3: all different positions 0, 1, 2, ..., n - 1 (the answer is small).
// mode 4: many points on few positions: only k + 1 + (n / 100) different positions.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], maxP = P[3], mode = P[4];
  long long* p = new long long[n];
  if (mode == 0) {
    for (long long i = 0; i < n; i++) p[i] = pick(0, maxP);
    // make sure of k + 1 different positions: the first k + 1 points are spread out evenly
    for (long long i = 0; i <= k && i < n; i++) p[i] = (maxP / (k + 1)) * i;    // needs maxP >= k + 1
  } else if (mode == 1) {
    long long clumps = k + 1, gap = maxP / clumps, width = maxP / 1000 + 1;
    if (width > gap / 4) width = gap / 4;
    for (long long i = 0; i < n; i++) { long long c = (i < clumps) ? i : pick(0, clumps - 1); p[i] = c * gap + pick(0, width); }
  } else if (mode == 2) {
    for (long long i = 0; i < n; i++) p[i] = (n > 1) ? i * (maxP / (n - 1)) : 0;
  } else if (mode == 3) {
    for (long long i = 0; i < n; i++) p[i] = i;
  } else {
    long long kinds = k + 1 + n / 100, gap = maxP / kinds;
    if (gap < 1) gap = 1;
    for (long long i = 0; i < n; i++) { long long c = (i < kinds) ? i : pick(0, kinds - 1); p[i] = c * gap; }
  }
  for (long long i = n - 1; i >= 1; i--) { long long o = pick(0, i); long long t = p[i]; p[i] = p[o]; p[o] = t; }
  out.reserve((size_t)(n * 11 + 32));
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(p[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] p;
}
