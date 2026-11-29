// P = {seed, n, k, dstep, hmax, mode}
// Positions are distinct: they grow by a random step in [1, dstep] and are then
// shuffled, so the input is not sorted.
// mode 0: random heights. mode 1: heights alternate low and high (many steep climbs).
// mode 2: all heights equal. mode 3: heights only go down.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], dstep = P[3], hmax = P[4], mode = P[5];
  long long* d = new long long[n];
  long long* h = new long long[n];
  long long pos = 0;
  for (long long i = 0; i < n; i++) {
    pos += pick(1, dstep);
    d[i] = pos;
    if (mode == 1) h[i] = (i % 2 == 0) ? pick(1, hmax / 10 + 1) : hmax - pick(0, hmax / 10);
    else if (mode == 2) h[i] = hmax;
    else if (mode == 3) h[i] = hmax - (hmax - 1) * i / (n > 1 ? n - 1 : 1);
    else h[i] = pick(1, hmax);
  }
  for (long long i = n - 1; i > 0; i--) {
    long long j = pick(0, i);
    long long t = d[i]; d[i] = d[j]; d[j] = t;
    t = h[i]; h[i] = h[j]; h[j] = t;
  }
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(d[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < n; i++) { out += std::to_string(h[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] d;
  delete[] h;
}
