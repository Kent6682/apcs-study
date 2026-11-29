// P = {seed, n, k, mode, kinds}
// mode 0: every stall sells a random kind in [1, kinds]
// mode 1: 1, 2, ..., kinds over and over (any `kinds` stalls in a row are all different)
// mode 2: every stall sells the same kind (kinds is ignored)
// mode 3: runs of random length (1 to 2 * kinds) in which all kinds differ; a new run
//         starts with the kind the last one ended with, so no stretch spans two runs
// mode 4: like mode 1, but about one stall in fifty is replaced by a random kind
// mode 5: 1, 2, ..., kinds, kinds, ..., 2, 1, 1, 2, ... (up and down)
// mode 6: a trap for "take the longest stretch first". With m = kinds, a block is
//         A B C A D C followed by one more copy of its last stall, where A, B, C, D
//         are runs of m different kinds each (4m kinds in all). The longest stretch,
//         B C A D (4m stalls), sits across the two halves A B C and A D C (3m each).
//         There are k / 2 blocks, so the best plan puts two tasters in every block
//         (6m a block); the greedy plan gets 5m. The rest of the row is kind 1.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], kinds = P[4];
  out.reserve((size_t)(n * 7 + 32));
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  long long runLeft = 0, runAt = 0, last = 1;
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0) v = pick(1, kinds);
    else if (mode == 1) v = i % kinds + 1;
    else if (mode == 2) v = 7;
    else if (mode == 3) {
      if (runLeft == 0) { runLeft = pick(1, 2 * kinds); runAt = last; }
      v = (runAt - 1) % 100000 + 1;
      runAt++; runLeft--; last = v;
    }
    else if (mode == 4) v = (pick(0, 49) == 0) ? pick(1, kinds) : i % kinds + 1;
    else if (mode == 5) { long long q = i % (2 * kinds); v = q < kinds ? q + 1 : 2 * kinds - q; }
    else {
      long long len = 6 * kinds + 1, block = i / len, at = i % len;
      if (block >= k / 2) v = 1;
      else {
        if (at == 6 * kinds) at = 6 * kinds - 1;                 // the extra copy of the last stall
        long long run = at / kinds, in = at % kinds;             // runs 0..5 are A B C A D C
        long long letter = (run == 3) ? 0 : (run == 4) ? 3 : (run == 5) ? 2 : run;
        v = letter * kinds + in + 1;
      }
    }
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
