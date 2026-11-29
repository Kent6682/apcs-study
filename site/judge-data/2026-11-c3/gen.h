// P = {seed, t, m, q, maxBits, cap}
// Each query is a random number with a random bit length up to maxBits, kept in [1, cap].
// Mixing bit lengths puts queries below, between and above the reachable numbers.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  long long q = P[3], maxBits = P[4], cap = P[5];
  out += std::to_string(P[1]) + " " + std::to_string(P[2]) + " " + std::to_string(q) + "\n";
  for (long long i = 0; i < q; i++) {
    int bits = 1 + (int)(rnd() % (unsigned long long)maxBits);
    unsigned long long v = rnd() & ((1ULL << bits) - 1);
    long long a = (long long)(v % (unsigned long long)cap) + 1;
    out += std::to_string(a);
    out += (i + 1 < q ? ' ' : '\n');
  }
}
