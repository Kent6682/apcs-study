// P = {seed, n, m, mode, maxW, maxT}
// mode 0: jobs with random ends anywhere
// mode 1: short jobs (at most 20 machines each)
// mode 2: every job covers all the machines
// mode 3: every job is a single machine
// mode 4: nested jobs: job i covers [i, n + 1 - i] while that is possible, then random
// Amounts are in [1, maxW], machine times in [1, maxT].
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], mode = P[3], maxW = P[4], maxT = P[5];
  out.reserve((size_t)(m * 18 + n * 4 + 32));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < m; i++) {
    long long l, r;
    if (mode == 2) { l = 1; r = n; }
    else if (mode == 3) { l = r = pick(1, n); }
    else if (mode == 1) { l = pick(1, n); r = l + pick(0, 19); if (r > n) r = n; }
    else if (mode == 4 && 2 * (i + 1) <= n + 1) { l = i + 1; r = n - i; }
    else { l = pick(1, n); r = pick(1, n); if (l > r) { long long t = l; l = r; r = t; } }
    out += std::to_string(l); out += ' ';
    out += std::to_string(r); out += ' ';
    out += std::to_string(pick(1, maxW)); out += '\n';
  }
  for (long long i = 0; i < n; i++) { out += std::to_string(pick(1, maxT)); out += (i + 1 < n ? ' ' : '\n'); }
}
