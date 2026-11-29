// P = {seed, n, m, mode, maxP}
// Room values add up to at most 10^9; every task asks for at most that sum.
// mode 0: room values at random in [1, maxP]; tasks at random in [1, sum]
// mode 1: every room is worth 1; tasks are large (most of a lap each time)
// mode 2: random rooms; every task asks for the whole sum (a full lap)
// mode 3: random rooms; every task asks for 1 (one room each time)
// mode 4: one room holds nearly everything, the others 1 each; tasks random
// mode 5: random rooms; tasks are sum - small or small, in turn
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], mode = P[3], maxP = P[4];
  long long* p = new long long[n];
  long long sum = 0;
  for (long long i = 0; i < n; i++) {
    if (mode == 1) p[i] = 1;
    else if (mode == 4) p[i] = 1;
    else p[i] = pick(1, maxP);
    sum += p[i];
  }
  if (mode == 4) { long long at = pick(0, n - 1); p[at] = 1000000000LL - (n - 1); sum = 1000000000LL; }
  out.reserve((size_t)(n * 11 + m * 11 + 32));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(p[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long k = 0; k < m; k++) {
    long long q;
    if (mode == 1) q = pick(sum - sum / 10, sum);
    else if (mode == 2) q = sum;
    else if (mode == 3) q = 1;
    else if (mode == 5) q = (k % 2 == 0) ? sum - pick(0, sum / 1000) : pick(1, sum / 1000 + 1);
    else q = pick(1, sum);
    if (q < 1) q = 1;
    if (q > sum) q = sum;
    out += std::to_string(q); out += (k + 1 < m ? ' ' : '\n');
  }
  delete[] p;
}
