// P = {seed, n, mode}
// A sequence of length 2n in which each of 1..n appears twice.
// mode 0: random order
// mode 1: 1 2 ... n 1 2 ... n          (i has i - 1 smaller numbers inside: the sum is n(n-1)/2)
// mode 2: n ... 2 1 1 2 ... n          (nested, small inside: i has 2(i - 1) smaller numbers inside)
// mode 3: 1 2 ... n n ... 2 1          (nested, large inside: nothing smaller inside, the sum is 0)
// mode 4: 1 1 2 2 ... n n              (the two always side by side: 0)
// mode 5: n ... 2 1 n ... 2 1          (i has i - 1 smaller numbers inside)
// mode 6: mode 2 with some random swaps of neighbours
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2];
  int* a = new int[2 * n];
  for (long long i = 0; i < n; i++) {
    if (mode == 1) { a[i] = (int)(i + 1); a[n + i] = (int)(i + 1); }
    else if (mode == 2 || mode == 6) { a[i] = (int)(n - i); a[n + i] = (int)(i + 1); }
    else if (mode == 3) { a[i] = (int)(i + 1); a[n + i] = (int)(n - i); }
    else if (mode == 5) { a[i] = (int)(n - i); a[n + i] = (int)(n - i); }
    else { a[2 * i] = (int)(i + 1); a[2 * i + 1] = (int)(i + 1); }
  }
  if (mode == 0) {
    for (long long i = 2 * n - 1; i > 0; i--) { long long j = pick(0, i); int t = a[i]; a[i] = a[j]; a[j] = t; }
  } else if (mode == 6) {
    for (long long q = 0; q < n / 3; q++) { long long j = pick(0, 2 * n - 2); int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
  }
  out.reserve((size_t)(2 * n * 7 + 16));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < 2 * n; i++) { out += std::to_string(a[i]); out += (i + 1 < 2 * n ? ' ' : '\n'); }
  delete[] a;
}
