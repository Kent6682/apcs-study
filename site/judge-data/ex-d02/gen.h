// P = {seed, n, m, mode, top}
// mode 0: appetites and sizes random in [1, top].
// mode 1: every cookie is smaller than every appetite: nobody is happy.
// mode 2: every cookie is huge: min(n, m) children are happy.
// mode 3: cookies just a little smaller than the appetites on average (many near misses).
// mode 4: all appetites and sizes equal.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], mode = P[3], top = P[4];
  out.reserve((size_t)((n + m) * 11 + 32));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0 || mode == 2) v = pick(1, top);
    else if (mode == 1) v = pick(top / 2 + 1, top);
    else if (mode == 3) v = pick(top / 4, top);
    else v = top;
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
  for (long long j = 0; j < m; j++) {
    long long v;
    if (mode == 0) v = pick(1, top);
    else if (mode == 1) v = pick(1, top / 2);
    else if (mode == 2) v = top;
    else if (mode == 3) v = pick(1, top - top / 4);
    else v = top;
    out += std::to_string(v);
    out += (j + 1 < m ? ' ' : '\n');
  }
}
