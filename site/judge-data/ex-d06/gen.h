// P = {seed, n, mode, top}
// Node labels are shuffled so that 1 is not special. Edge lengths are random in [1, top].
// mode 0: random tree (each node joins a random earlier node).
// mode 1: a path (the deepest tree; the diameter is the whole path).
// mode 2: a star around one node.
// mode 3: a caterpillar: a long spine with one leaf on every spine node.
// mode 4: a "broom": a path of n / 2 nodes, the rest hang on its last node.
// Only <string> is available here, so the shuffle and the parents use plain arrays.
static long long G_label[200005], G_parent[200005];
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], top = P[3];
  for (long long i = 1; i <= n; i++) G_label[i] = i;
  for (long long i = n; i > 1; i--) { long long j = pick(1, i); long long t = G_label[i]; G_label[i] = G_label[j]; G_label[j] = t; }
  for (long long i = 2; i <= n; i++) {
    long long p;
    if (mode == 0) p = pick(1, i - 1);
    else if (mode == 1) p = i - 1;
    else if (mode == 2) p = 1;
    else if (mode == 3) p = (i % 2 == 0) ? (i > 2 ? i - 2 : 1) : i - 1;
    else p = (i <= n / 2) ? i - 1 : (n / 2 > 0 ? n / 2 : 1);
    G_parent[i] = p;
  }
  out.reserve((size_t)(n * 24 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 2; i <= n; i++) {
    out += std::to_string(G_label[i]) + " " + std::to_string(G_label[G_parent[i]]) + " " + std::to_string(pick(1, top)) + "\n";
  }
}
