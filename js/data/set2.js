// ชุดที่ 2: 5 problems. (Solutions are not included in this repository.)
window.SETS=window.SETS||[];
window.SETS.push({
  name: "ชุดที่ 2",
  problems: [
  {
    id: "s2q1",
    title: "ปีอธิกสุรทิน",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับปี ค.ศ. (จำนวนเต็ม) แล้วบอกว่าเป็นปีอธิกสุรทินหรือไม่<br>
<b>Output:</b> <code>Leap year</code> หรือ <code>Not leap year</code>`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read year"/]
I --> D1{"year % 400 == 0 ?"}
D1 -->|Yes| L[/"print Leap year"/]
D1 -->|No| D2{"year % 100 == 0 ?"}
D2 -->|Yes| N[/"print Not leap year"/]
D2 -->|No| D3{"year % 4 == 0 ?"}
D3 -->|Yes| L
D3 -->|No| N
L --> E(["End"])
N --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int year;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "2000\n", expected: "Leap year\n"},
      {input: "1900\n", expected: "Not leap year\n"},
      {input: "2024\n", expected: "Leap year\n"},
      {input: "2023\n", expected: "Not leap year\n"},
      {input: "2100\n", expected: "Not leap year\n"},
      {input: "1996\n", expected: "Leap year\n"},
      {input: "2025\n", expected: "Not leap year\n"}
    ],
    samples: 1
  },
  {
    id: "s2q2",
    title: "แฟกทอเรียล",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while"],
    body: `รับจำนวนเต็ม <code>n</code> (0 ≤ n ≤ 10) แล้วแสดงค่า n! (0! = 1)<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> <code>n! = ผลลัพธ์</code> เช่น <code>5! = 120</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int n, fact = 0;
    cin >> n;
    int i = 1;
    while (i < n) {
        fact = fact * i;
        i++
    }
    cout << n << "! = " << fact << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "5\n", expected: "5! = 120\n"},
      {input: "0\n", expected: "0! = 1\n"},
      {input: "1\n", expected: "1! = 1\n"},
      {input: "10\n", expected: "10! = 3628800\n"},
      {input: "7\n", expected: "7! = 5040\n"},
      {input: "3\n", expected: "3! = 6\n"}
    ],
    samples: 1
  },
  {
    id: "s2q3",
    title: "กลับลำดับข้อมูลใน array",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["array","while"],
    body: `รับจำนวนเต็ม <code>n</code> (1 ≤ n ≤ 100) แล้วรับจำนวนเต็ม n ตัวเก็บใน array จากนั้น<b>กลับลำดับข้อมูลใน array เดิม</b> (สลับตัวหน้ากับตัวหลังเข้ามาเรื่อย ๆ ห้ามสร้าง array ใหม่) แล้วแสดงผล<br>
เติมโค้ดในช่อง <code>_____</code> ให้ถูกต้อง<br>
<b>Input:</b> n แล้วตามด้วยจำนวนเต็ม n ตัว<br>
<b>Output:</b> <code>Reversed:</code> ตามด้วยข้อมูลแต่ละตัว โดยมีช่องว่างนำหน้าทุกตัว (เช่น <code>Reversed: 5 4 3</code>)`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int a[100], n;
    cin >> n;
    for (int i = 0; i < _____; i++) {
        cin >> a[i];
    }
    int left = 0, right = _____;
    while (left < right) {
        int temp = a[left];
        a[left] = _____;
        a[right] = temp;
        left++;
        _____;
    }
    cout << "Reversed:";
    for (int i = 0; i < n; i++) {
        cout << " " << a[i];
    }
    cout << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "5\n1 2 3 4 5\n", expected: "Reversed: 5 4 3 2 1\n"},
      {input: "4\n10 20 30 40\n", expected: "Reversed: 40 30 20 10\n"},
      {input: "1\n7\n", expected: "Reversed: 7\n"},
      {input: "2\n-3 9\n", expected: "Reversed: 9 -3\n"},
      {input: "6\n5 5 1 2 2 9\n", expected: "Reversed: 9 2 2 1 5 5\n"},
      {input: "7\n1 0 0 0 0 0 2\n", expected: "Reversed: 2 0 0 0 0 0 1\n"}
    ],
    samples: 1
  },
  {
    id: "s2q4",
    title: "ความสูงของบันได",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["cmath","function"],
    body: `บันไดยาว <code>L</code> เมตร พาดกับกำแพงทำมุม <code>deg</code> องศากับพื้น จงหาความสูงที่บันไดแตะกำแพง (h = L × sin θ)<br>
เติมโค้ดในช่อง <code>_____</code> (ฟังก์ชัน sin ใช้หน่วยเรเดียน ค่า π ใช้ <code>M_PI</code>)<br>
<b>Input:</b> L deg &nbsp; <b>Output:</b> <code>Height = ค่า</code> (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)`,
    starter: `#include <iostream>
#include <cmath>
using namespace std;

double toRadians(double deg) {
    return deg * _____ / 180.0;
}

double ladderHeight(double length, double deg) {
    return length * _____(toRadians(_____));
}

int main() {
    double L, deg;
    cin >> L >> deg;
    cout << "Height = " << ladderHeight(L, deg) << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "5 30\n", expected: "Height = 2.5\n"},
      {input: "10 90\n", expected: "Height = 10\n"},
      {input: "4.5 60\n", expected: "Height = 3.89711\n"},
      {input: "8 45\n", expected: "Height = 5.65685\n"},
      {input: "6 0\n", expected: "Height = 0\n"},
      {input: "3 75\n", expected: "Height = 2.89778\n"}
    ],
    samples: 1
  },
  {
    id: "s2q5",
    title: "ตรวจคำที่อ่านเหมือนกันทั้งหน้าหลัง",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["string","function"],
    body: `รับคำ 1 คำ (ไม่มีเว้นวรรค) แล้วตรวจว่าเป็น palindrome หรือไม่ (ตัวพิมพ์เล็ก/ใหญ่ถือว่าต่างกัน)<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> <code>Yes</code> หรือ <code>No</code>`,
    starter: `#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(string s) {
    int left = 0;
    int right = s.length();
    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int main() {
    string word;
    cin >> word;
    if (isPalindrome(word) {
        cout << "Yes" << endl;
    } else {
        cout << "No" << endl;
    }
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "level\n", expected: "Yes\n"},
      {input: "hello\n", expected: "No\n"},
      {input: "a\n", expected: "Yes\n"},
      {input: "abba\n", expected: "Yes\n"},
      {input: "Racecar\n", expected: "No\n"},
      {input: "madam\n", expected: "Yes\n"},
      {input: "ab\n", expected: "No\n"}
    ],
    samples: 1
  },
  {
    id: "s2q6",
    title: "ห.ร.ม. และ ค.ร.น.",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while","function"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับจำนวนเต็มบวก 2 ตัว x และ y หา ห.ร.ม. (GCD) ด้วยวิธีของยูคลิด แล้วหา ค.ร.น. (LCM = x × y ÷ GCD)<br>
ถ้า GCD เท่ากับ 1 ให้พิมพ์บรรทัดที่สามว่า <code>Coprime</code><br>
<b>Output:</b> <code>GCD = ค่า</code> / <code>LCM = ค่า</code> (และ <code>Coprime</code> ถ้าเข้าเงื่อนไข) &nbsp; (ค่าไม่เกินช่วงของ int)`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read x , y"/]
I --> A["a = x , b = y"]
A --> W{"b != 0 ?"}
W -->|Yes| R["r = a % b"]
R --> M["a = b"]
M --> N["b = r"]
N --> W
W -->|No| G["gcd = a"]
G --> L["lcm = x * y / gcd"]
L --> O[/"print GCD = gcd<br/>print LCM = lcm"/]
O --> C{"gcd == 1 ?"}
C -->|Yes| P[/"print Coprime"/]
C -->|No| E(["End"])
P --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int x, y, a, b, r, gcd, lcm;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "12 8\n", expected: "GCD = 4\nLCM = 24\n"},
      {input: "240 750\n", expected: "GCD = 30\nLCM = 6000\n"},
      {input: "7 13\n", expected: "GCD = 1\nLCM = 91\nCoprime\n"},
      {input: "100 100\n", expected: "GCD = 100\nLCM = 100\n"},
      {input: "1 99\n", expected: "GCD = 1\nLCM = 99\nCoprime\n"},
      {input: "36 60\n", expected: "GCD = 12\nLCM = 180\n"},
      {input: "17 51\n", expected: "GCD = 17\nLCM = 51\n"},
      {input: "21 6\n", expected: "GCD = 3\nLCM = 42\n"}
    ],
    samples: 1
  }
  ]
});
