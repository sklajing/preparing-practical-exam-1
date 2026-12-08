// ชุดที่ 1: 5 problems. (Solutions are not included in this repository.)
window.SETS=window.SETS||[];
window.SETS.push({
  name: "ชุดที่ 1",
  problems: [
  {
    id: "s1q1",
    title: "ค่าตั๋วสวนสัตว์",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> ที่กำหนด รับอายุ (จำนวนเต็ม) แล้วแสดงค่าตั๋ว<br>
<b>Output:</b> <code>Price = ราคา</code> (ขึ้นบรรทัดใหม่ท้ายสุด)`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read age"/]
I --> D1{"age <= 5 ?"}
D1 -->|Yes| P0["price = 0"]
D1 -->|No| D2{"age <= 12 ?"}
D2 -->|Yes| P1["price = 50"]
D2 -->|No| D3{"age >= 60 ?"}
D3 -->|Yes| P2["price = 60"]
D3 -->|No| P3["price = 100"]
P0 --> O
P1 --> O
P2 --> O
P3 --> O[/"print Price = price"/]
O --> E(["End"])`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int age, price;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "3\n", expected: "Price = 0\n"},
      {input: "5\n", expected: "Price = 0\n"},
      {input: "6\n", expected: "Price = 50\n"},
      {input: "12\n", expected: "Price = 50\n"},
      {input: "13\n", expected: "Price = 100\n"},
      {input: "35\n", expected: "Price = 100\n"},
      {input: "59\n", expected: "Price = 100\n"},
      {input: "60\n", expected: "Price = 60\n"},
      {input: "81\n", expected: "Price = 60\n"}
    ],
    samples: 1
  },
  {
    id: "s1q2",
    title: "ผลบวกของหลัก",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while"],
    body: `รับจำนวนเต็มบวก <code>n</code> แล้วแสดงผลบวกของทุกหลักในตัวเลข<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> <code>Sum of digits = ผลบวก</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int n, sum = 0
    cin >> n;
    while (n > 0) {
        sum = sum + n / 10;
        n = n % 10;
    }
    cout << "Sum of digits = " << sum << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "123\n", expected: "Sum of digits = 6\n"},
      {input: "7\n", expected: "Sum of digits = 7\n"},
      {input: "1000\n", expected: "Sum of digits = 1\n"},
      {input: "98765\n", expected: "Sum of digits = 35\n"},
      {input: "2025\n", expected: "Sum of digits = 9\n"},
      {input: "10\n", expected: "Sum of digits = 1\n"}
    ],
    samples: 1
  },
  {
    id: "s1q3",
    title: "คะแนนสูงสุดและค่าเฉลี่ย",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["array","while"],
    body: `รับจำนวนนักเรียน <code>n</code> (1 ≤ n ≤ 100) แล้วรับคะแนนของนักเรียนทีละคนเก็บไว้ใน <b>array</b> จากนั้นแสดง<b>คะแนนสูงสุด</b>และ<b>ค่าเฉลี่ย</b> (ค่าเฉลี่ยเป็นทศนิยมได้ แสดงด้วย <code>cout</code> ตามปกติ)<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Input:</b> n แล้วตามด้วยคะแนน n ตัว<br>
<b>Output:</b> <code>Max = ค่า</code> และ <code>Average = ค่า</code> (อย่างละบรรทัด)`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int n, score[100], i = 0, sum = 0, max;
    cin >> n;
    while (i < n) {
        cin >> score[i];
        sum = sum + score[i];
        i++;
    }
    max = score[1]
    i = 1;
    while (i < n) {
        if (score[i] < max) {
            max = score[i];
        }
        i++;
    }
    cout << "Max = " << max << endl;
    cout << "Average = " << sum / n << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "5\n70 85 90 65 80\n", expected: "Max = 90\nAverage = 78\n"},
      {input: "6\n10 20 30 40 50 63\n", expected: "Max = 63\nAverage = 35.5\n"},
      {input: "4\n100 50 60 70\n", expected: "Max = 100\nAverage = 70\n"},
      {input: "1\n88\n", expected: "Max = 88\nAverage = 88\n"},
      {input: "4\n1 2 2 2\n", expected: "Max = 2\nAverage = 1.75\n"},
      {input: "3\n0 0 5\n", expected: "Max = 5\nAverage = 1.66667\n"}
    ],
    samples: 1
  },
  {
    id: "s1q4",
    title: "ระยะห่างระหว่างสองจุด",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["cmath","function"],
    body: `เติมโค้ดในช่อง <code>_____</code> ให้ฟังก์ชัน <code>distance</code> คืนระยะห่างระหว่างจุด (x1,y1) และ (x2,y2) (ใช้ฟังก์ชันจาก &lt;cmath&gt;)<br>
<b>Input:</b> x1 y1 x2 y2 (จำนวนจริง) &nbsp; <b>Output:</b> <code>Distance = ค่า</code> (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)`,
    starter: `#include <iostream>
#include <cmath>
using namespace std;

double distance(double x1, double y1, double x2, double y2) {
    double dx = x2 - x1;
    double dy = y2 - y1;
    return _____(_____ + _____);
}

int main() {
    double a, b, c, d;
    cin >> a >> b >> c >> d;
    cout << "Distance = " << distance(a, b, c, d) << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "0 0 3 4\n", expected: "Distance = 5\n"},
      {input: "1 1 1 1\n", expected: "Distance = 0\n"},
      {input: "-2 -3 4 5\n", expected: "Distance = 10\n"},
      {input: "1.5 2.5 -3.5 0.5\n", expected: "Distance = 5.38516\n"},
      {input: "10 0 0 10\n", expected: "Distance = 14.1421\n"}
    ],
    samples: 1
  },
  {
    id: "s1q5",
    title: "นับสระและตัวพิมพ์ใหญ่ (เขียนฟังก์ชันช่วย)",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["string","function","while"],
    body: `รับข้อความ 1 คำ (ไม่มีเว้นวรรค) แล้วนับจำนวน<b>สระภาษาอังกฤษ</b> (a e i o u ทั้งตัวพิมพ์เล็กและใหญ่) และจำนวน<b>ตัวพิมพ์ใหญ่</b><br>
โปรแกรมแบ่งงานเป็นฟังก์ชันช่วย 2 ตัว: <code>toLower</code> แปลงตัวพิมพ์ใหญ่เป็นตัวพิมพ์เล็ก และ <code>isVowel</code> ตรวจว่าเป็นสระหรือไม่<br>
คำใบ้: ตัวพิมพ์ใหญ่ A-Z มีรหัส ASCII น้อยกว่าตัวพิมพ์เล็กอยู่ 32<br>
เติมโค้ดในช่อง <code>_____</code><br>
<b>Output:</b> บรรทัดแรก <code>Vowels = x</code> บรรทัดสอง <code>Uppercase = y</code>`,
    starter: `#include <iostream>
#include <string>
using namespace std;

// แปลงตัวพิมพ์ใหญ่ A-Z เป็นตัวพิมพ์เล็ก (ตัวอื่นคืนค่าเดิม)
char toLower(char c) {
    if (c >= 'A' && c <= _____) {
        return c + _____;
    }
    return c;
}

// คืน true ถ้า c เป็นสระ (c ต้องเป็นตัวพิมพ์เล็ก)
bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || _____ || c == 'u';
}

int main() {
    string text;
    cin >> text;
    int vowels = 0, upper = 0;
    int i = 0;
    while (i < text._____()) {
        if (text[i] >= 'A' && text[i] <= 'Z') {
            upper++;
        }
        if (isVowel(toLower(text[i]))) {
            vowels++;
        }
        i++;
    }
    cout << "Vowels = " << vowels << endl;
    cout << "Uppercase = " << upper << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "HelloWorld\n", expected: "Vowels = 3\nUppercase = 2\n"},
      {input: "AEIOUaeiou\n", expected: "Vowels = 10\nUppercase = 5\n"},
      {input: "rhythm\n", expected: "Vowels = 0\nUppercase = 0\n"},
      {input: "CppProgrammingIsFUN\n", expected: "Vowels = 5\nUppercase = 6\n"},
      {input: "ChiangMaiUniversity\n", expected: "Vowels = 8\nUppercase = 3\n"},
      {input: "xyz\n", expected: "Vowels = 0\nUppercase = 0\n"},
      {input: "Programming\n", expected: "Vowels = 3\nUppercase = 1\n"}
    ],
    samples: 1
  },
  {
    id: "s1q6",
    title: "Collatz: จำนวนก้าวและค่าสูงสุด",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while","if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับจำนวนเต็มบวก <code>n</code> แล้วทำซ้ำจน n เป็น 1<br>
ถ้า n เป็นเลขคู่ ให้ n = n / 2 ถ้าเป็นเลขคี่ให้ n = 3n + 1 นับจำนวนก้าวที่ทำ และจำค่าสูงสุดที่ n เคยเป็น (รวมค่าเริ่มต้น)<br>
<b>Output:</b> บรรทัดแรก <code>Steps = ก้าว</code> บรรทัดสอง <code>Max = ค่าสูงสุด</code>`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read n"/]
I --> A["steps = 0 , maxv = n"]
A --> W{"n != 1 ?"}
W -->|No| O[/"print Steps = steps<br/>print Max = maxv"/]
W -->|Yes| E{"n is even ?"}
E -->|Yes| H["n = n / 2"]
E -->|No| T["n = 3 * n + 1"]
H --> C["steps = steps + 1"]
T --> C
C --> M{"n > maxv ?"}
M -->|Yes| U["maxv = n"]
M -->|No| W
U --> W
O --> X(["End"])`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int n, steps, maxv;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1\n", expected: "Steps = 0\nMax = 1\n"},
      {input: "6\n", expected: "Steps = 8\nMax = 16\n"},
      {input: "7\n", expected: "Steps = 16\nMax = 52\n"},
      {input: "27\n", expected: "Steps = 111\nMax = 9232\n"},
      {input: "16\n", expected: "Steps = 4\nMax = 16\n"},
      {input: "97\n", expected: "Steps = 118\nMax = 9232\n"},
      {input: "3\n", expected: "Steps = 7\nMax = 16\n"}
    ],
    samples: 1
  }
  ]
});
