// P = {seed, n, K, mode, top}
// The values are positive and add up to at most 10^9.
// mode 0: random values in [1, top].
// mode 1: all values equal to top (the cut is always in the middle; many ties
//         between two middle positions).
// mode 2: values rise from left to right up to about top (the best point is far
//         to the right).
// mode 3: one huge value (about 9 * 10^8) at a random position, the rest in [1, top].
// mode 4: values of 1, except that every 1000th is top.
// mode 5: values of 1, except that the first and the last are top (heavy ends).
// mode 6: values that halve from left to right: top, top / 2, top / 4, ... (at least 1):
//         the balance point is right at the left end of every piece.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], K = P[2], mode = P[3], top = P[4];
  long long heavy = (mode == 3) ? pick(0, n - 1) : -1;
  out.reserve((size_t)(n * 11 + 32));
  out += std::to_string(n) + " " + std::to_string(K) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0 || mode == 3) v = pick(1, top);
    else if (mode == 1) v = top;
    else if (mode == 2) v = 1 + i * (top - 1) / (n > 1 ? n - 1 : 1);
    else if (mode == 4) v = (i % 1000 == 999) ? top : 1;
    else if (mode == 5) v = (i == 0 || i == n - 1) ? top : 1;
    else { v = (i < 62) ? (top >> i) : 0; if (v < 1) v = 1; }
    if (i == heavy) v = 900000000;
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
