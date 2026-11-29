// P = {seed, n, mode, spread}
// Builds a permutation of 1..n first:
// mode 0: random
// mode 1: rising        (the smallest is always at the left end: n steps)
// mode 2: falling       (always at the right end: n steps)
// mode 3: small numbers at both ends, growing towards the middle
// mode 4: rising, then a random shuffle of blocks of 50
// mode 5: the smallest alternates between the two ends of what is left
//         (1 at the left, 2 at the right, 3 at the left, ...)
// mode 6: the largest third (shuffled), then 1, then the rest (shuffled): the left
//         side is shorter but its sum is larger.
// mode 7: the mirror image of mode 6.
// mode 8: 1 in the middle with equal sums on both sides (of every four numbers in
//         a row the outer two go left and the inner two go right); needs n = 4k + 1.
//         No random part is added for spread > 1, so the sums stay equal.
// spread 1: the numbers are the permutation itself (subtask 1).
// spread > 1: number v becomes (v - 1) * spread + 1 + (something in 0..spread-1),
// which keeps the order and all numbers different; needs n * spread <= 10^7.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], spread = P[3];
  long long* a = new long long[n];
  for (long long i = 0; i < n; i++) a[i] = i + 1;
  if (mode == 0) {
    for (long long i = n - 1; i > 0; i--) { long long j = pick(0, i); long long t = a[i]; a[i] = a[j]; a[j] = t; }
  } else if (mode == 2) {
    for (long long i = 0; i < n; i++) a[i] = n - i;
  } else if (mode == 3) {
    long long lo = 0, hi = n - 1;
    for (long long v = 1; v <= n; v++) { if (v % 2) a[lo++] = v; else a[hi--] = v; }
  } else if (mode == 4) {
    for (long long b = 0; b + 50 <= n; b += 50)
      for (long long i = 49; i > 0; i--) { long long j = pick(0, i); long long t = a[b + i]; a[b + i] = a[b + j]; a[b + j] = t; }
  } else if (mode == 5) {
    long long lo = 0, hi = n - 1;
    for (long long v = 1; v <= n; v++) { if (pick(0, 3) != 0 ? (v % 2 == 1) : (v % 2 == 0)) a[lo++] = v; else a[hi--] = v; }
  } else if (mode == 6 || mode == 7) {
    long long big = n / 3, at = 0;
    for (long long v = n - big + 1; v <= n; v++) a[at++] = v;
    for (long long i = big - 1; i > 0; i--) { long long j = pick(0, i); long long t = a[i]; a[i] = a[j]; a[j] = t; }
    a[at++] = 1;
    long long from = at;
    for (long long v = 2; v <= n - big; v++) a[at++] = v;
    for (long long i = n - 1; i > from; i--) { long long j = pick(from, i); long long t = a[i]; a[i] = a[j]; a[j] = t; }
    if (mode == 7) for (long long i = 0, j = n - 1; i < j; i++, j--) { long long t = a[i]; a[i] = a[j]; a[j] = t; }
  } else if (mode == 8) {
    long long half = (n - 1) / 2, l = 0, r2 = half + 1;
    a[half] = 1;
    for (long long v = 2; v + 3 <= n; v += 4) { a[l++] = v; a[l++] = v + 3; a[r2++] = v + 1; a[r2++] = v + 2; }
    for (long long i = half - 1; i > 0; i--) { long long j = pick(0, i); long long t = a[i]; a[i] = a[j]; a[j] = t; }
    for (long long i = n - 1; i > half + 1; i--) { long long j = pick(half + 1, i); long long t = a[i]; a[i] = a[j]; a[j] = t; }
  }
  out.reserve((size_t)(n * 9 + 16));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v = spread > 1 ? (a[i] - 1) * spread + 1 + (mode == 8 ? 0 : pick(0, spread - 1)) : a[i];
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
  delete[] a;
}
