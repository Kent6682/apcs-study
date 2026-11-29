// P = {seed, n, k, maxv, mode}
// The statement promises that in every prefix the counts of odd and even
// numbers differ by at most 2000; the generator steers back when it gets near.
// mode 0: odd or even at random. mode 1: strictly alternating.
// mode 2: long stretches of one kind (up to 1500 in a row).
// mode 3: 1990 even numbers, then 1990 odd numbers, and so on: the largest swings allowed.
// mode 4: all 1s and 2s at random (small sums).
// mode 5: odd, odd, even, even, repeated: only a few different balances ever occur.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], maxv = P[3], mode = P[4];
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  long long bal = 0;          // odd count minus even count so far
  long long stretch = 0;      // numbers left in the current stretch (mode 2)
  bool odd = true;
  for (long long i = 0; i < n; i++) {
    if (mode == 1) odd = (i % 2 == 0);
    else if (mode == 3) odd = (i / 1990) % 2 == 1;
    else if (mode == 5) odd = (i % 4) < 2;
    else if (mode == 2) {
      if (stretch == 0) { odd = pick(0, 1) == 1; stretch = pick(1, 1500); }
      stretch--;
    } else odd = pick(0, 1) == 1;
    if (bal >= 1990) odd = false;
    if (bal <= -1990) odd = true;
    bal += odd ? 1 : -1;
    long long v;
    if (mode == 4) v = odd ? 1 : 2;
    else {
      v = pick(1, maxv);
      if ((v % 2 == 1) != odd) v = (v < maxv) ? v + 1 : v - 1;
      if (v < 1) v = odd ? 1 : 2;
    }
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
