// P = {seed, n, m, mode, top}
// mode 0: random one-way roads (a != b), lengths in [1, top], plus a chain 1 -> 2 -> ... -> n so n is reachable.
// mode 1: a chain 1 -> 2 -> ... -> n of length-1 roads, and the other roads are long shortcuts:
//         the shortest way is the long chain of short roads (many updates for a careless search).
// mode 2: random roads, but nothing ever enters n: the answer is -1.
// mode 3: a "ladder": roads i -> i + 1 and i -> i + 2 with lengths chosen so that every node is improved
//         many times when the queue does not pick the smallest distance first.
// mode 4: everything leaves 1 directly (a star) plus random roads.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], mode = P[3], top = P[4];
  out.reserve((size_t)(m * 26 + 32));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  long long written = 0;
  auto road = [&](long long a, long long b, long long w) {
    out += std::to_string(a) + " " + std::to_string(b) + " " + std::to_string(w) + "\n";
    written++;
  };
  if (mode == 0 || mode == 1) {
    for (long long i = 1; i < n && written < m; i++) road(i, i + 1, mode == 1 ? 1 : pick(1, top));
  }
  if (mode == 3) {
    for (long long i = 1; i < n && written < m; i++) {
      road(i, i + 1, 2);
      if (i + 2 <= n && written < m) road(i, i + 2, 3);
    }
  }
  if (mode == 4) {
    for (long long b = 2; b <= n && written < m; b++) road(1, b, pick(top / 2, top));
  }
  while (written < m) {
    long long a = pick(1, n), b = pick(1, n);
    if (a == b) continue;
    if (mode == 2 && b == n) continue;
    if (mode == 1) road(a, b, pick(top / 2, top));
    else road(a, b, pick(1, top));
  }
}
