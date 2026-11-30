// P = {seed, n, mode, top}
// mode 0: random in [-top, top].
// mode 1: all negative, in [-top, -1].
// mode 2: all positive (the answer is the whole sum, past int).
// mode 3: big jumps: +top and -(top - 1) taking turns.
// mode 4: mostly small negatives with a rare large positive.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], top = P[3];
  out.reserve((size_t)(n * 12 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0) v = pick(-top, top);
    else if (mode == 1) v = pick(-top, -1);
    else if (mode == 2) v = pick(1, top);
    else if (mode == 3) v = (i % 2 == 0) ? top : -(top - 1);
    else v = (pick(1, 1000) == 1) ? pick(top / 2, top) : pick(-1000, -1);
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
