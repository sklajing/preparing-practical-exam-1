// ชุดที่ 6: 5 problems. (Solutions are not included in this repository.)
window.SETS=window.SETS||[];
window.SETS.push({
  name: "ชุดที่ 6",
  problems: [
  {
    id: "s6q1",
    title: "ส่วนลดตามยอดซื้อ",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับยอดซื้อ (จำนวนจริง) แล้วคำนวณราคาสุทธิหลังหักส่วนลด<br>
<b>Output:</b> <code>Net = ราคาสุทธิ</code> (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read total"/]
I --> D1{"total >= 1000 ?"}
D1 -->|Yes| A["rate = 0.10"]
D1 -->|No| D2{"total >= 500 ?"}
D2 -->|Yes| B["rate = 0.05"]
D2 -->|No| C["rate = 0"]
A --> N["net = total - total * rate"]
B --> N
C --> N
N --> O[/"print Net = net"/]
O --> E(["End"])`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    double total, rate, net;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1200\n", expected: "Net = 1080\n"},
      {input: "1000\n", expected: "Net = 900\n"},
      {input: "999.99\n", expected: "Net = 949.99\n"},
      {input: "500\n", expected: "Net = 475\n"},
      {input: "499.5\n", expected: "Net = 499.5\n"},
      {input: "0\n", expected: "Net = 0\n"},
      {input: "2550.75\n", expected: "Net = 2295.68\n"}
    ],
    samples: 1
  },
  {
    id: "s6q2",
    title: "เงินฝากเพิ่มเป็นสองเท่า",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while"],
    body: `ฝากเงิน <code>P</code> บาท ดอกเบี้ยทบต้น <code>r</code> เปอร์เซ็นต์ต่อปี ต้องใช้เวลากี่ปีเงินจึงถึง 2 เท่าของต้นทุนขึ้นไปเป็นครั้งแรก<br>
(ทุกปี amount = amount × (1 + r/100))<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Input:</b> P r (จำนวนจริง r &gt; 0) &nbsp; <b>Output:</b> <code>Years = จำนวนปี</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    double P, r;
    cin >> P >> r;
    double amount = P;
    int years = 0;
    while (amount > 2 * P) {
        amount = amount * (1 + r / 100)
        years++;
    }
    cout << "Years = " << years << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1000 5\n", expected: "Years = 15\n"},
      {input: "5000 10\n", expected: "Years = 8\n"},
      {input: "100 50\n", expected: "Years = 2\n"},
      {input: "2000 3.5\n", expected: "Years = 21\n"},
      {input: "1 100\n", expected: "Years = 1\n"},
      {input: "10000 7\n", expected: "Years = 11\n"}
    ],
    samples: 1
  },
  {
    id: "s6q3",
    title: "ความยาวและการกลับคำ (char array)",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["array","string"],
    body: `รับคำหนึ่งคำ (ไม่มีช่องว่าง ยาวไม่เกิน 49 ตัวอักษร) เก็บใน <b>char array</b> (c-style string ซึ่งจบด้วย <code>'\\0'</code>) แสดง<b>ความยาว</b>ของคำ (ไม่นับ <code>'\\0'</code>) และ<b>คำที่กลับด้าน</b><br>
เติมโค้ดในช่อง <code>_____</code> ให้ถูกต้อง<br>
<b>Input:</b> คำ 1 คำ<br>
<b>Output:</b> <code>Length = ความยาว</code> และ <code>Reverse = คำที่กลับด้าน</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    char word[50];
    cin >> word;
    int len = 0;
    while (word[len] != _____) {
        len++;
    }
    cout << "Length = " << len << endl;
    cout << "Reverse = ";
    for (int i = _____; i >= 0; i--) {
        cout << _____;
    }
    cout << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "HelloWorld\n", expected: "Length = 10\nReverse = dlroWolleH\n"},
      {input: "a\n", expected: "Length = 1\nReverse = a\n"},
      {input: "racecar\n", expected: "Length = 7\nReverse = racecar\n"},
      {input: "CPE102\n", expected: "Length = 6\nReverse = 201EPC\n"},
      {input: "Programming\n", expected: "Length = 11\nReverse = gnimmargorP\n"},
      {input: "xy\n", expected: "Length = 2\nReverse = yx\n"}
    ],
    samples: 1
  },
  {
    id: "s6q4",
    title: "ทรงกระบอก",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["cmath","function"],
    body: `หาปริมาตร V = π r² h และพื้นที่ผิวทั้งหมด A = 2π r (r + h) ของทรงกระบอก<br>
เติมโค้ดในช่อง <code>_____</code> (ใช้ <code>M_PI</code> จาก &lt;cmath&gt;)<br>
<b>Input:</b> r h &nbsp; <b>Output:</b> <code>Volume = ค่า</code> และ <code>Area = ค่า</code> (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)`,
    starter: `#include <iostream>
#include <cmath>
using namespace std;

double volume(double r, double h) {
    return _____ * pow(r, 2) * h;
}

double area(double r, double h) {
    return 2 * M_PI * r * (_____ + _____);
}

int main() {
    double r, h;
    cin >> r >> h;
    cout << "Volume = " << volume(r, h) << endl;
    cout << "Area = " << area(r, h) << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1 1\n", expected: "Volume = 3.14159\nArea = 12.5664\n"},
      {input: "3 5\n", expected: "Volume = 141.372\nArea = 150.796\n"},
      {input: "2.5 10\n", expected: "Volume = 196.35\nArea = 196.35\n"},
      {input: "0.5 4\n", expected: "Volume = 3.14159\nArea = 14.1372\n"},
      {input: "10 0.1\n", expected: "Volume = 31.4159\nArea = 634.602\n"},
      {input: "7 7\n", expected: "Volume = 1077.57\nArea = 615.752\n"}
    ],
    samples: 1
  },
  {
    id: "s6q5",
    title: "ตรวจความแข็งแรงของรหัสผ่าน",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["string","function","while"],
    body: `รหัสผ่านที่ "Strong" ต้องยาวอย่างน้อย 8 ตัวอักษร และมีตัวพิมพ์ใหญ่ ตัวพิมพ์เล็ก และตัวเลขอย่างน้อยอย่างละ 1 ตัว (รับรหัสผ่านที่ไม่มีเว้นวรรค 1 คำ)<br>
คำใบ้: ตัวอักษรเรียงตามรหัส ASCII ต่อเนื่องกัน เช่น 'A' ถึง 'Z'<br>
เติมโค้ดในช่อง <code>_____</code><br>
<b>Output:</b> <code>Strong</code> หรือ <code>Weak</code>`,
    starter: `#include <iostream>
#include <string>
using namespace std;

bool isStrong(string pw) {
    bool hasUpper = false, hasLower = false, hasDigit = false;
    int i = 0;
    while (i < pw.size()) {
        if (pw[i] >= 'A' && pw[i] <= _____) hasUpper = true;
        if (pw[i] >= 'a' && pw[i] <= 'z') hasLower = true;
        if (pw[i] >= _____ && pw[i] <= '9') hasDigit = true;
        i++;
    }
    return pw.size() >= _____ && hasUpper && hasLower && hasDigit;
}

int main() {
    string pw;
    cin >> pw;
    if (isStrong(pw)) cout << "Strong" << endl;
    else cout << "Weak" << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "Abcdef12\n", expected: "Strong\n"},
      {input: "abcdefgh1\n", expected: "Weak\n"},
      {input: "ABCDEFG1\n", expected: "Weak\n"},
      {input: "Ab1\n", expected: "Weak\n"},
      {input: "Password123\n", expected: "Strong\n"},
      {input: "12345678\n", expected: "Weak\n"},
      {input: "HelloWorld\n", expected: "Weak\n"},
      {input: "aB3dEfGh\n", expected: "Strong\n"}
    ],
    samples: 1
  },
  {
    id: "s6q6",
    title: "เกมทายเลข",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while","if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> เกมทายเลข เลขลับคือ <code>37</code> ผู้เล่นทายได้สูงสุด 5 ครั้ง<br>
Input: ตัวเลขที่ผู้เล่นทายทีละครั้ง (มีให้ครบอย่างน้อยเท่าที่เกมต้องการ) &nbsp; Output ตามที่ flowchart ระบุ`,
    flow: `flowchart TD
S(["Start"]) --> A["secret = 37 , tries = 0 , won = 0"]
A --> L{"tries < 5 and won == 0 ?"}
L -->|Yes| R[/"read guess"/]
R --> T["tries = tries + 1"]
T --> C{"guess == secret ?"}
C -->|Yes| W["won = 1"]
C -->|No| D{"guess < secret ?"}
D -->|Yes| LO[/"print Too low"/]
D -->|No| HI[/"print Too high"/]
W --> L
LO --> L
HI --> L
L -->|No| Q{"won == 1 ?"}
Q -->|Yes| PW[/"print You win in tries tries"/]
Q -->|No| PL[/"print You lose! The number was secret"/]
PW --> E(["End"])
PL --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int secret, tries, won, guess;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "37\n", expected: "You win in 1 tries\n"},
      {input: "50 25 37\n", expected: "Too high\nToo low\nYou win in 3 tries\n"},
      {input: "10 20 30 40 50\n", expected: "Too low\nToo low\nToo low\nToo high\nToo high\nYou lose! The number was 37\n"},
      {input: "1 99 50 40 38\n", expected: "Too low\nToo high\nToo high\nToo high\nToo high\nYou lose! The number was 37\n"},
      {input: "36 38 37\n", expected: "Too low\nToo high\nYou win in 3 tries\n"},
      {input: "60 70 80 90 99 37\n", expected: "Too high\nToo high\nToo high\nToo high\nToo high\nYou lose! The number was 37\n"}
    ],
    samples: 1
  }
  ]
});
