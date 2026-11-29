// P = {seed, n, maxW, maxF, mode}
// mode 0: weights at random in [1, maxW], counts at random in [1, maxF].
// mode 1: the weight and the count of an item are in a fixed ratio for many items
//         (w = c * a, f = c * b for a few pairs a, b), so there are many ties.
// mode 2: heavy items are used often: w at random, f about w * maxF / maxW.
// mode 3: every item weighs maxW and is used maxF times (the largest answer).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], maxW = P[2], maxF = P[3], mode = P[4];
  long long* w = new long long[n];
  long long* f = new long long[n];
  for (long long i = 0; i < n; i++) {
    if (mode == 0) { w[i] = pick(1, maxW); f[i] = pick(1, maxF); }
    else if (mode == 1) {
      long long a = pick(1, 4), b = pick(1, 4), top = maxW / a < maxF / b ? maxW / a : maxF / b;
      if (top < 1) { a = 1; b = 1; top = maxW < maxF ? maxW : maxF; }
      long long c = pick(1, top);
      w[i] = c * a; f[i] = c * b;
    } else if (mode == 2) {
      w[i] = pick(1, maxW);
      f[i] = w[i] * maxF / maxW + pick(-2, 2);
      if (f[i] < 1) f[i] = 1;
      if (f[i] > maxF) f[i] = maxF;
    } else { w[i] = maxW; f[i] = maxF; }
  }
  out.reserve((size_t)(n * 10 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(w[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < n; i++) { out += std::to_string(f[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] w;
  delete[] f;
}
