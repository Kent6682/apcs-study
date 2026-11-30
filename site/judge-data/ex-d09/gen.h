// P = {seed, n, m, mode, top}
// mode 0: a random spanning tree first (so everything can be joined), then random roads.
// mode 1: like 0, but the tree roads are the most expensive: the answer avoids most of them.
// mode 2: random roads only among cities 1 .. n - 1: city n can never be joined, the answer is -1.
// mode 3: a long chain 1 - 2 - ... - n of cheap roads plus random expensive roads (a deep union-find).
// mode 4: like 0 (a spanning tree first), but every road has the same cost.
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
  if (mode == 0 || mode == 1 || mode == 4) {
    for (long long i = 2; i <= n && written < m; i++) road(i, pick(1, i - 1), mode == 0 ? pick(1, top) : top);
  } else if (mode == 3) {
    for (long long i = 1; i < n && written < m; i++) road(i, i + 1, pick(1, 10));
  }
  while (written < m) {
    long long hi = (mode == 2) ? n - 1 : n;
    long long a = pick(1, hi), b = pick(1, hi);
    if (a == b) continue;
    long long w;
    if (mode == 1) w = pick(1, top - 1);
    else if (mode == 3) w = pick(top / 2, top);
    else if (mode == 4) w = top;
    else w = pick(1, top);
    road(a, b, w);
  }
}
