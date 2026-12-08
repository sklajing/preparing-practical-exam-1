// ชุดที่ 5: 5 problems. (Solutions are not included in this repository.)
window.SETS=window.SETS||[];
window.SETS.push({
  name: "ชุดที่ 5",
  problems: [
  {
    id: "s5q1",
    title: "ดัชนีมวลกาย (BMI)",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับน้ำหนัก w (กก.) และส่วนสูง h (เมตร) เป็นจำนวนจริง คำนวณ BMI = w / (h × h) แล้วบอกกลุ่ม<br>
<b>Output:</b> <code>BMI = ค่า</code> (แสดงด้วย cout ปกติ) และบรรทัดถัดไปเป็นกลุ่ม <code>Underweight</code> / <code>Normal</code> / <code>Overweight</code> / <code>Obese</code>`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read w , h"/]
I --> C["bmi = w / (h * h)"]
C --> P[/"print BMI = bmi"/]
P --> D1{"bmi < 18.5 ?"}
D1 -->|Yes| A[/"print Underweight"/]
D1 -->|No| D2{"bmi < 25 ?"}
D2 -->|Yes| B[/"print Normal"/]
D2 -->|No| D3{"bmi < 30 ?"}
D3 -->|Yes| C2[/"print Overweight"/]
D3 -->|No| D[/"print Obese"/]
A --> E(["End"])
B --> E
C2 --> E
D --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    double w, h, bmi;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "50 1.75\n", expected: "BMI = 16.3265\nUnderweight\n"},
      {input: "70 1.75\n", expected: "BMI = 22.8571\nNormal\n"},
      {input: "85 1.75\n", expected: "BMI = 27.7551\nOverweight\n"},
      {input: "100 1.70\n", expected: "BMI = 34.6021\nObese\n"},
      {input: "45 1.60\n", expected: "BMI = 17.5781\nUnderweight\n"},
      {input: "60 1.60\n", expected: "BMI = 23.4375\nNormal\n"},
      {input: "72 1.6\n", expected: "BMI = 28.125\nOverweight\n"}
    ],
    samples: 1
  },
  {
    id: "s5q2",
    title: "กลับหลักของตัวเลข",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while"],
    body: `รับจำนวนเต็มบวก <code>n</code> แล้วแสดงตัวเลขที่ได้จากการกลับลำดับหลัก (เช่น 1200 กลับเป็น 21 เพราะเป็นจำนวนเต็ม)<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> <code>Reversed = ค่า</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int n, rev;
    cin >> n;
    while (n > 0) {
        int digit = n % 10;
        rev = rev + digit;
        n = n / 10;
    }
    cout << "Reversed = " << rev << endl
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "123\n", expected: "Reversed = 321\n"},
      {input: "1200\n", expected: "Reversed = 21\n"},
      {input: "7\n", expected: "Reversed = 7\n"},
      {input: "9081\n", expected: "Reversed = 1809\n"},
      {input: "100\n", expected: "Reversed = 1\n"},
      {input: "54321\n", expected: "Reversed = 12345\n"}
    ],
    samples: 1
  },
  {
    id: "s5q3",
    title: "วันที่เท่าไรของปี",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["array","while"],
    body: `ปีหนึ่ง (ปีธรรมดา ไม่ใช่ปีอธิกสุรทิน) มี 12 เดือน จำนวนวันในแต่ละเดือนเก็บไว้ใน array <code>days</code> รับเดือน <code>month</code> (1–12) และวันที่ <code>day</code> แล้วแสดงว่าเป็น<b>วันที่เท่าไรของปี</b> (1 ม.ค. = วันที่ 1)<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง (ระวังข้อมูลใน array ด้วย)<br>
<b>Input:</b> month day<br>
<b>Output:</b> <code>Day of year = ค่า</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int days[12] = {31, 28, 31, 30, 31, 30, 31, 30, 31, 31, 30, 31};
    int month, day, total = 0, i = 0;
    cin >> month >> day;
    while (i <= month) {
        total = total + days[i];
        i++
    }
    cout << "Day of year = " << total << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1 1\n", expected: "Day of year = 1\n"},
      {input: "1 31\n", expected: "Day of year = 31\n"},
      {input: "3 1\n", expected: "Day of year = 60\n"},
      {input: "12 31\n", expected: "Day of year = 365\n"},
      {input: "8 15\n", expected: "Day of year = 227\n"},
      {input: "9 1\n", expected: "Day of year = 244\n"},
      {input: "5 20\n", expected: "Day of year = 140\n"},
      {input: "2 28\n", expected: "Day of year = 59\n"}
    ],
    samples: 1
  },
  {
    id: "s5q4",
    title: "ค่าเฉลี่ยและส่วนเบี่ยงเบนมาตรฐาน",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["cmath","function"],
    body: `รับจำนวนจริง 3 จำนวน หาค่าเฉลี่ย (mean) และส่วนเบี่ยงเบนมาตรฐานของประชากร σ = √( ((a−m)² + (b−m)² + (c−m)²) / 3 )<br>
เติมโค้ดในช่อง <code>_____</code><br>
<b>Output:</b> <code>Mean = ค่า</code> และ <code>SD = ค่า</code> (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)`,
    starter: `#include <iostream>
#include <cmath>
using namespace std;

double mean(double a, double b, double c) {
    return (a + b + c) / _____;
}

double stddev(double a, double b, double c) {
    double m = mean(a, b, c);
    double sum = pow(a - m, 2) + pow(b - m, 2) + _____(c - m, 2);
    return _____(sum / 3);
}

int main() {
    double a, b, c;
    cin >> a >> b >> c;
    cout << "Mean = " << mean(a, b, c) << endl;
    cout << "SD = " << stddev(a, b, c) << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1 2 3\n", expected: "Mean = 2\nSD = 0.816497\n"},
      {input: "5 5 5\n", expected: "Mean = 5\nSD = 0\n"},
      {input: "10 20 30\n", expected: "Mean = 20\nSD = 8.16497\n"},
      {input: "2.5 3.5 9\n", expected: "Mean = 5\nSD = 2.85774\n"},
      {input: "-1 0 1\n", expected: "Mean = 0\nSD = 0.816497\n"},
      {input: "70 85 92\n", expected: "Mean = 82.3333\nSD = 9.17727\n"}
    ],
    samples: 1
  },
  {
    id: "s5q5",
    title: "สลับตัวพิมพ์เล็ก/ใหญ่ (ฟังก์ชัน toggleCase)",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["string","function"],
    body: `รับข้อความ 1 คำ (ไม่มีเว้นวรรค) แล้วสลับตัวพิมพ์เล็ก↔ใหญ่ของตัวอักษรภาษาอังกฤษ (ตัวอื่นคงเดิม) และนับจำนวนตัวอักษรที่ถูกสลับ โดยใช้ฟังก์ชัน <code>toggleCase</code> ที่สลับให้ 1 ตัวอักษร<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> บรรทัดแรกเป็นข้อความที่สลับแล้ว บรรทัดสอง <code>Changed = จำนวน</code>`,
    starter: `#include <iostream>
#include <string>
using namespace std;

char toggleCase(char c) {
    if (c >= 'a' && c < 'z') {
        return c - 32;
    }
    else if (c >= 'A' && c <= 'Z') {
        return c + 32
    }
    return c;
}

int main() {
    string s;
    cin >> s;
    int changed = 0;
    for (int i = 0; i < s.size(); i++) {
        if (toggleCase(s[i]) == s[i]) {
            changed++;
        }
        s[i] = toggleCase(s[i]);
    }
    cout << s << endl;
    cout << "Changed = " << changed << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "HelloWorld\n", expected: "hELLOwORLD\nChanged = 10\n"},
      {input: "abcDEF123\n", expected: "ABCdef123\nChanged = 6\n"},
      {input: "12345\n", expected: "12345\nChanged = 0\n"},
      {input: "C++IsGreat!\n", expected: "c++iSgREAT!\nChanged = 8\n"},
      {input: "cPe102\n", expected: "CpE102\nChanged = 3\n"},
      {input: "aZ\n", expected: "Az\nChanged = 2\n"},
      {input: "xyz\n", expected: "XYZ\nChanged = 3\n"},
      {input: "Zz\n", expected: "zZ\nChanged = 2\n"}
    ],
    samples: 1
  },
  {
    id: "s5q6",
    title: "ตู้ ATM จำลอง",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while","if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> จำลองตู้ ATM รหัสผ่านที่ถูกต้องคือ <code>1234</code> ผู้ใช้กรอกผิดได้สูงสุด 3 ครั้ง<br>
Input: รหัสผ่านที่กรอก (ทีละครั้งจนกว่าจะถูกหรือครบ 3 ครั้ง) ต่อด้วยยอดเงินเริ่มต้น แล้วตามด้วยจำนวนเงินที่ถอนไปเรื่อยๆ จนพบ <code>0</code><br>
Output ตามที่ flowchart ระบุ (<code>Wrong PIN</code>, <code>Card locked</code>, <code>Insufficient funds</code>, <code>Balance = ..</code>)`,
    flow: `flowchart TD
S(["Start"]) --> A["tries = 0 , ok = 0"]
A --> L{"tries < 3 and ok == 0 ?"}
L -->|Yes| R[/"read pin"/]
R --> C{"pin == 1234 ?"}
C -->|Yes| K["ok = 1"]
C -->|No| W[/"print Wrong PIN"/]
W --> T["tries = tries + 1"]
K --> L
T --> L
L -->|No| Q{"ok == 1 ?"}
Q -->|No| LK[/"print Card locked"/]
Q -->|Yes| B[/"read balance"/]
B --> RW[/"read amount"/]
RW --> Z{"amount == 0 ?"}
Z -->|Yes| E(["End"])
Z -->|No| F{"amount > balance ?"}
F -->|Yes| IN[/"print Insufficient funds"/]
F -->|No| SB["balance = balance - amount"]
SB --> PB[/"print Balance = balance"/]
IN --> RW
PB --> RW
LK --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int tries, ok, pin, balance, amount;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1234\n1000\n200\n300\n0\n", expected: "Balance = 800\nBalance = 500\n"},
      {input: "1111\n2222\n3333\n", expected: "Wrong PIN\nWrong PIN\nWrong PIN\nCard locked\n"},
      {input: "1111\n1234\n500\n600\n500\n0\n", expected: "Wrong PIN\nInsufficient funds\nBalance = 0\n"},
      {input: "0000\n1111\n1234\n100\n0\n", expected: "Wrong PIN\nWrong PIN\n"},
      {input: "1234\n50\n0\n", expected: ""},
      {input: "1234\n300\n100\n100\n100\n100\n0\n", expected: "Balance = 200\nBalance = 100\nBalance = 0\nInsufficient funds\n"}
    ],
    samples: 1
  }
  ]
});
