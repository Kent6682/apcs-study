// P = {seed, n, len, letters, mode}
// mode 0: n random strings over the first `letters` letters, lengths at random in 1..len.
// mode 1: every string has length len and uses exactly `letters` different letters;
//         they all start with the same len - 4 characters, so only the end decides.
// mode 2: like mode 1, but one string somewhere uses one letter less.
// mode 3: like mode 1, but the strings are the same up to their length: lengths at
//         random in len - 50 .. len, each a beginning of one long string.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], len = P[2], letters = P[3], mode = P[4];
  out.reserve((size_t)(n * (len + 1) + 16));
  out += std::to_string(n) + "\n";
  // a shuffled alphabet, so that the letters used are not always A, B, C, ...
  char abc[26];
  for (int i = 0; i < 26; i++) abc[i] = (char)('A' + i);
  for (int i = 25; i >= 1; i--) { int o = (int)pick(0, i); char t = abc[i]; abc[i] = abc[o]; abc[o] = t; }
  std::string head;
  if (mode != 0) {
    // starts with every one of the letters once, then random ones
    for (long long i = 0; i < len; i++) head += abc[i < letters ? i : pick(0, letters - 1)];
  }
  long long odd = (mode == 2) ? pick(0, n - 1) : -1;
  for (long long i = 0; i < n; i++) {
    if (mode == 0) {
      long long l = pick(1, len);
      for (long long j = 0; j < l; j++) out += abc[pick(0, letters - 1)];
    } else if (mode == 3) {
      out.append(head, 0, (size_t)pick(len - 50, len));
    } else if (i == odd) {
      // the same string with the last of the letters replaced by the first
      for (long long j = 0; j < len; j++) out += (head[j] == abc[letters - 1]) ? abc[0] : head[j];
    } else {
      out.append(head, 0, (size_t)(len - 4));
      for (int j = 0; j < 4; j++) out += abc[pick(0, letters - 1)];
    }
    out += '\n';
  }
}
