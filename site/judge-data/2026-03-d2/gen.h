// P = {seed, n, m, shape, wlo, whi, piece, fixed}
// The numbers 1..n are shuffled and cut into pieces of up to `piece` numbers
// (exactly `piece` numbers when fixed = 1).
// Inside a piece each number is joined to the next one; a piece may also be
// closed into a ring by joining its last number back to its first.
// shape 0: lines only. shape 1: rings only. shape 2: both.
// shape 3: rings whose weights are all positive except one domino of weight wlo.
//          The best run is then the whole ring without that domino, and it crosses
//          the seam wherever a solution happens to cut the ring open.
// Weights come from [wlo, whi]; one domino is forced positive, as the statement promises.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], shape = P[3], wlo = P[4], whi = P[5], piece = P[6];
  int* perm = new int[n];
  for (long long i = 0; i < n; i++) perm[i] = (int)i + 1;
  for (long long i = n - 1; i > 0; i--) { long long j = pick(0, i); int t = perm[i]; perm[i] = perm[j]; perm[j] = t; }

  int* ea = new int[m];
  int* eb = new int[m];
  int* ew = new int[m];
  long long made = 0, at = 0;
  while (made < m && at < n) {
    long long len = P[7] ? piece : pick(2, piece < 2 ? 2 : piece);
    if (at + len > n) len = n - at;
    if (len < 2) break;
    bool ring = shape == 1 || shape == 3 || (shape == 2 && pick(0, 1) == 1);
    long long first = made;
    for (long long i = 0; i + 1 < len && made < m; i++) {
      ea[made] = perm[at + i]; eb[made] = perm[at + i + 1]; ew[made] = (int)pick(wlo, whi); made++;
    }
    if (ring && made < m) { ea[made] = perm[at + len - 1]; eb[made] = perm[at]; ew[made] = (int)pick(wlo, whi); made++; }
    if (shape == 3 && made > first) {
      for (long long i = first; i < made; i++) ew[i] = (int)pick(1, whi);
      ew[pick(first, made - 1)] = (int)wlo;
    }
    at += len;
  }
  if (made > 0) { long long j = pick(0, made - 1); if (ew[j] <= 0) ew[j] = (int)pick(1, whi > 0 ? whi : 1); }
  for (long long i = made - 1; i > 0; i--) {
    long long j = pick(0, i);
    int t = ea[i]; ea[i] = ea[j]; ea[j] = t;
    t = eb[i]; eb[i] = eb[j]; eb[j] = t;
    t = ew[i]; ew[i] = ew[j]; ew[j] = t;
  }
  out += std::to_string(n) + " " + std::to_string(made) + "\n";
  for (long long i = 0; i < made; i++) out += std::to_string(ea[i]) + " " + std::to_string(eb[i]) + " " + std::to_string(ew[i]) + "\n";
  delete[] perm; delete[] ea; delete[] eb; delete[] ew;
}
