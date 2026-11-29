// P = {seed, n, force, splitPct, blackPct}
// Builds the expression of a random picture from the top: a block larger than
// `force` is always divided; a smaller block (of more than one pixel) is divided
// with a chance of splitPct per cent; otherwise it gets one colour, black with a
// chance of blackPct per cent. Four quarters that come out as the same single
// colour are written as that colour, so the expression is what the picture would
// really be compressed to.
// Length: n = 1024, force = 2, splitPct = 65 gives about 1,050,000 characters.
static unsigned long long df_state;
static long long df_pick(long long lo, long long hi) {
  df_state ^= df_state << 13; df_state ^= df_state >> 7; df_state ^= df_state << 17;
  return lo + (long long)(df_state % (unsigned long long)(hi - lo + 1));
}
static void df_build(std::string& out, long long size, long long force, long long splitPct, long long blackPct) {
  bool divide = size > 1 && (size > force || df_pick(1, 100) <= splitPct);
  if (!divide) { out += (df_pick(1, 100) <= blackPct) ? '1' : '0'; return; }
  size_t at = out.size();
  out += '2';
  for (int k = 0; k < 4; k++) df_build(out, size / 2, force, splitPct, blackPct);
  if (out.size() == at + 5 && out[at + 1] != '2' && out[at + 1] == out[at + 2] && out[at + 2] == out[at + 3] && out[at + 3] == out[at + 4]) {
    char colour = out[at + 1];
    out.resize(at);
    out += colour;
  }
}
static void gen(const long long* P, std::string& out) {
  df_state = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  long long n = P[1], force = P[2], splitPct = P[3], blackPct = P[4];
  out.reserve(1200000);
  df_build(out, n, force, splitPct, blackPct);
  out += "\n" + std::to_string(n) + "\n";
}
