#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    string out;
    int n = s.size();
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        out += s[i];
        if (j - i > 1) out += to_string(j - i);
        i = j;
    }
    cout << out << "\n";
    return 0;
}
