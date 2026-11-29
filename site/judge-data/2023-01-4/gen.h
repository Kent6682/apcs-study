// P = {seed, n, k, mode, maxCoord, maxLen}
// mode 0: starts anywhere in [0, maxCoord - length], lengths in [0, maxLen]
// mode 1: every activity is a single moment (L = R) in [0, maxCoord]
// mode 2: activities laid end to end, each starting exactly where the one
//         before it stops (which clashes), in k + 1 parallel rows, shuffled
// mode 3: half are short (length up to maxLen / 50 + 1), half are long
//         (length around maxLen), all inside [0, maxCoord]
// mode 4: all the same activity [maxCoord / 2, maxCoord / 2 + maxLen]
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], maxCoord = P[4], maxLen = P[5];
  long long* L = new long long[n];
  long long* R = new long long[n];
  for (long long i = 0; i < n; i++) {
    long long len, start;
    if (mode == 0) { len = pick(0, maxLen); start = pick(0, maxCoord - len); }
    else if (mode == 1) { len = 0; start = pick(0, maxCoord); }
    else if (mode == 2) {
      long long rows = k + 1, perRow = n / rows + 1;
      long long step = maxCoord / (perRow + 1);
      if (step < 1) step = 1;
      long long col = i / rows;
      start = col * step; len = step;
      if (start + len > maxCoord) { start = maxCoord - len; }
    }
    else if (mode == 3) {
      if (pick(0, 1)) len = pick(0, maxLen / 50 + 1); else len = pick(maxLen / 2, maxLen);
      start = pick(0, maxCoord - len);
    }
    else { len = maxLen; start = maxCoord / 2; }
    L[i] = start; R[i] = start + len;
  }
  for (long long i = n - 1; i > 0; i--) {
    long long j = pick(0, i);
    long long t = L[i]; L[i] = L[j]; L[j] = t;
    t = R[i]; R[i] = R[j]; R[j] = t;
  }
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(L[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < n; i++) { out += std::to_string(R[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] L; delete[] R;
}
