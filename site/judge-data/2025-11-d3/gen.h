// P = {seed, n, mode}
// mode 0: random order. mode 1: already sorted (1 on top). mode 2: reversed.
// mode 3: 1, n, 2, n - 1, ... so the next number is always far away.
// mode 4: sorted except for a few random swaps. mode 5: two interleaved runs.
// mode 6: like mode 3 but starting from the bottom: n, ..., 2 on the two ends the other way round.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  long long n = P[1], mode = P[2];
  int* p = new int[n];
  for (long long i = 0; i < n; i++) p[i] = (int)i + 1;
  if (mode == 0) {
    for (long long i = n - 1; i > 0; i--) { long long j = (long long)(rnd() % (unsigned long long)(i + 1)); int t = p[i]; p[i] = p[j]; p[j] = t; }
  } else if (mode == 2) {
    for (long long i = 0; i < n; i++) p[i] = (int)(n - i);
  } else if (mode == 3) {
    // value v goes to position: small values to the two ends alternately, so that
    // taking 1, 2, 3, ... jumps between the left end and the right end each time
    long long lo = 0, hi = n - 1;
    for (long long v = 1; v <= n; v++) { if (v % 2) p[lo++] = (int)v; else p[hi--] = (int)v; }
  } else if (mode == 6) {
    long long lo = 0, hi = n - 1;
    for (long long v = 1; v <= n; v++) { if (v % 2) p[hi--] = (int)v; else p[lo++] = (int)v; }
  } else if (mode == 4) {
    for (long long k = 0; k < n / 100 + 1; k++) { long long a = (long long)(rnd() % (unsigned long long)n), b = (long long)(rnd() % (unsigned long long)n); int t = p[a]; p[a] = p[b]; p[b] = t; }
  } else if (mode == 5) {
    long long half = (n + 1) / 2;
    for (long long i = 0; i < n; i++) p[i] = (int)((i % 2 == 0) ? i / 2 + 1 : half + i / 2 + 1);
    if (n % 2 == 0) { /* values half+1..n fill the odd positions exactly */ }
  }
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(p[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] p;
}
