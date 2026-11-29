// P = {seed, n, mode, top}
// mode 0: random values in [0, top].
// mode 1: falling all the way: every pair is out of order (top >= n - 1).
// mode 2: rising all the way: no pair is out of order.
// mode 3: random values in [0, top] with top small: many equal values.
// mode 4: falling in long blocks of equal values (equal values are not out of order).
// mode 5: rising, then 1% of the positions are swapped with a random other position.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], top = P[3];
  long long* a = new long long[n];
  for (long long i = 0; i < n; i++) {
    if (mode == 0 || mode == 3) a[i] = pick(0, top);
    else if (mode == 1) a[i] = top - i * (top / (n > 1 ? n - 1 : 1));
    else if (mode == 2 || mode == 5) a[i] = i * (top / (n > 1 ? n - 1 : 1));
    else a[i] = top - (i / 100) * (top / (n / 100 + 1));
  }
  if (mode == 5) for (long long k = 0; k < n / 100; k++) { long long i = pick(0, n - 1), j = pick(0, n - 1); long long t = a[i]; a[i] = a[j]; a[j] = t; }
  out.reserve((size_t)(n * 8 + 16));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(a[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] a;
}
