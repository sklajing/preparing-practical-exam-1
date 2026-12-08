// ชุดที่ 3: 5 problems. (Solutions are not included in this repository.)
window.SETS=window.SETS||[];
window.SETS.push({
  name: "ชุดที่ 3",
  problems: [
  {
    id: "s3q1",
    title: "ค่าไฟฟ้าแบบขั้นบันได",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับจำนวนหน่วยไฟฟ้า (จำนวนเต็ม) แล้วคำนวณค่าไฟ<br>
<b>Output:</b> <code>Bill = จำนวนเงิน</code>`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read units"/]
I --> D{"units <= 100 ?"}
D -->|Yes| A["bill = units * 3"]
D -->|No| B["bill = 100 * 3 + (units - 100) * 5"]
A --> O[/"print Bill = bill"/]
B --> O
O --> E(["End"])`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int units, bill;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "50\n", expected: "Bill = 150\n"},
      {input: "100\n", expected: "Bill = 300\n"},
      {input: "101\n", expected: "Bill = 305\n"},
      {input: "250\n", expected: "Bill = 1050\n"},
      {input: "0\n", expected: "Bill = 0\n"},
      {input: "1000\n", expected: "Bill = 4800\n"}
    ],
    samples: 1
  },
  {
    id: "s3q2",
    title: "ผลรวมจำนวนที่หาร 3 หรือ 5 ลงตัว",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while","if-else"],
    body: `รับจำนวนเต็มบวก <code>N</code> แล้วหาผลรวมของจำนวนตั้งแต่ 1 ถึง N ที่ <b>หาร 3 ลงตัว หรือ หาร 5 ลงตัว</b><br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> <code>Sum = ผลรวม</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int N, sum = 0;
    cin >> N;
    int i = 1;
    while (i <= N) {
        if (i % 3 = 0 && i % 5 == 0) {
            sum = sum + i;
        }
    }
    cout << "Sum = " << sum << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "10\n", expected: "Sum = 33\n"},
      {input: "1\n", expected: "Sum = 0\n"},
      {input: "15\n", expected: "Sum = 60\n"},
      {input: "100\n", expected: "Sum = 2418\n"},
      {input: "999\n", expected: "Sum = 233168\n"},
      {input: "4\n", expected: "Sum = 3\n"}
    ],
    samples: 1
  },
  {
    id: "s3q3",
    title: "นับจำนวนนักเรียนในแต่ละเกรด",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["array","if-else"],
    body: `รับจำนวนนักเรียน <code>n</code> แล้วรับคะแนน (0–100) ของนักเรียนแต่ละคน นับจำนวนนักเรียนในแต่ละเกรดโดยเก็บตัวนับไว้ใน array <code>cnt</code> (ช่อง 0–4 แทนเกรด A B C D F ตามลำดับ)<br>
เกณฑ์: 80 ขึ้นไป = A, 70–79 = B, 60–69 = C, 50–59 = D, ต่ำกว่า 50 = F<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง<br>
<b>Output:</b> 5 บรรทัด <code>A: จำนวน</code> ไปจนถึง <code>F: จำนวน</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int n, score, cnt[5] = {0};
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> score;
        if (score > 80) cnt[0]++;
        else if (score >= 70) cnt[2]++
        else if (score >= 60) cnt[2]++;
        else if (score >= 40) cnt[3]++;
        else cnt[4]++;
    }
    cout << "A: " << cnt[0] << endl;
    cout << "B: " << cnt[1] << endl;
    cout << "C: " << cnt[2] << endl;
    cout << "D: " << cnt[3] << endl;
    cout << "F: " << cnt[5] << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "8\n95 80 79 70 65 59 50 20\n", expected: "A: 2\nB: 2\nC: 1\nD: 2\nF: 1\n"},
      {input: "1\n100\n", expected: "A: 1\nB: 0\nC: 0\nD: 0\nF: 0\n"},
      {input: "5\n49 10 0 30 45\n", expected: "A: 0\nB: 0\nC: 0\nD: 0\nF: 5\n"},
      {input: "6\n80 80 80 79 69 59\n", expected: "A: 3\nB: 1\nC: 1\nD: 1\nF: 0\n"},
      {input: "4\n60 70 50 49\n", expected: "A: 0\nB: 1\nC: 1\nD: 1\nF: 1\n"},
      {input: "3\n85 72 66\n", expected: "A: 1\nB: 1\nC: 1\nD: 0\nF: 0\n"}
    ],
    samples: 1
  },
  {
    id: "s3q4",
    title: "มูลค่ารถหลังเสื่อมราคา",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["cmath","function"],
    body: `รถยนต์ราคา <code>price</code> บาท เสื่อมราคาปีละ <code>rate</code> เปอร์เซ็นต์ของมูลค่าในปีก่อนหน้า ดังนั้นมูลค่าหลังผ่านไป <code>years</code> ปี = price × (1 − rate/100)<sup>years</sup><br>
เติมโค้ดในช่อง <code>_____</code> ให้ฟังก์ชัน <code>valueAfter</code> คืนมูลค่าหลัง years ปี (ใช้ฟังก์ชันจาก &lt;cmath&gt;)<br>
<b>Input:</b> price rate years (price, rate เป็นจำนวนจริง years เป็นจำนวนเต็ม) &nbsp; <b>Output:</b> <code>Value = ค่า</code> (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)`,
    starter: `#include <iostream>
#include <cmath>
using namespace std;

double valueAfter(double price, double rate, int years) {
    double factor = 1 - rate / _____;
    return price * _____(factor, _____);
}

int main() {
    double price, rate;
    int years;
    cin >> price >> rate >> years;
    cout << "Value = " << valueAfter(price, rate, _____) << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1000 10 3\n", expected: "Value = 729\n"},
      {input: "2500 8 4\n", expected: "Value = 1790.98\n"},
      {input: "100 20 0\n", expected: "Value = 100\n"},
      {input: "500 5 2\n", expected: "Value = 451.25\n"},
      {input: "12000 15 5\n", expected: "Value = 5324.46\n"},
      {input: "750 12.5 3\n", expected: "Value = 502.441\n"}
    ],
    samples: 1
  },
  {
    id: "s3q5",
    title: "รหัสเลื่อนตัวอักษร (Caesar) แบบเขียนฟังก์ชัน",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["string","function","while"],
    body: `รับ <code>k</code> (เลื่อนไปข้างหน้า k ตำแหน่ง) แล้วรับข้อความ 1 คำ (ไม่มีเว้นวรรค) เข้ารหัสเฉพาะ<b>ตัวพิมพ์เล็ก a-z</b> โดยเลื่อนวนกลับจาก z ไป a ได้ ตัวอักษรอื่นคงเดิม<br>
ให้เขียนฟังก์ชัน <code>shift(c, k)</code> ที่คืนตัวอักษรหลังเลื่อนของ 1 ตัวอักษร แล้วเรียกใช้ใน <code>main</code> กับทุกตัวอักษรของข้อความ<br>
เติมโค้ดในช่อง <code>_____</code><br>
<b>Input:</b> k แล้วตามด้วยข้อความ &nbsp; <b>Output:</b> ข้อความที่เข้ารหัสแล้ว`,
    starter: `#include <iostream>
#include <string>
using namespace std;

// คืนตัวอักษร c ที่เลื่อนไปข้างหน้า k ตำแหน่ง (เฉพาะตัวพิมพ์เล็ก a-z)
char shift(char c, int k) {
    if (c >= 'a' && c <= 'z') {
        return 'a' + (c - _____ + k) % _____;
    }
    return c;
}

int main() {
    int k;
    string text;
    cin >> k >> text;
    int i = 0;
    while (i < text.size()) {
        text[i] = shift(text[i], _____);
        _____;
    }
    cout << text << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "3\nhello\n", expected: "khoor\n"},
      {input: "1\nxyz\n", expected: "yza\n"},
      {input: "13\nHello,World!\n", expected: "Hryyb,Wbeyq!\n"},
      {input: "0\nsame\n", expected: "same\n"},
      {input: "25\nattack\n", expected: "zsszbj\n"},
      {input: "5\nCPE102isfun\n", expected: "CPE102nxkzs\n"},
      {input: "7\nzebra\n", expected: "gliyh\n"}
    ],
    samples: 1
  },
  {
    id: "s3q6",
    title: "สถิติจากข้อมูลที่รับเข้ามา",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while","if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับจำนวนเต็มไปเรื่อยๆ จนกว่าจะพบ <code>0</code> (0 ไม่นับเป็นข้อมูล) แล้วแสดงสถิติ<br>
ถ้าไม่มีข้อมูลเลยให้พิมพ์ <code>No data</code> มิฉะนั้นพิมพ์ 4 บรรทัด: <code>Count = ..</code>, <code>Max = ..</code>, <code>Min = ..</code>, <code>Average = ..</code> (ค่าเฉลี่ยแสดงด้วย cout ปกติ)`,
    flow: `flowchart TD
S(["Start"]) --> A["count = 0 , sum = 0"]
A --> R[/"read x"/]
R --> Z{"x == 0 ?"}
Z -->|No| F{"count == 0 ?"}
F -->|Yes| I["maxv = x , minv = x"]
F -->|No| G{"x > maxv ?"}
G -->|Yes| GM["maxv = x"]
G -->|No| H{"x < minv ?"}
GM --> H
H -->|Yes| HM["minv = x"]
H -->|No| U
HM --> U
I --> U["count = count + 1<br/>sum = sum + x"]
U --> R
Z -->|Yes| C{"count == 0 ?"}
C -->|Yes| N[/"print No data"/]
C -->|No| P[/"print Count, Max, Min<br/>Average = sum / count"/]
N --> E(["End"])
P --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int x, count, sum, maxv, minv;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "0\n", expected: "No data\n"},
      {input: "5 3 8 1 9 0\n", expected: "Count = 5\nMax = 9\nMin = 1\nAverage = 5.2\n"},
      {input: "-4 -9 -1 0\n", expected: "Count = 3\nMax = -1\nMin = -9\nAverage = -4.66667\n"},
      {input: "7 0\n", expected: "Count = 1\nMax = 7\nMin = 7\nAverage = 7\n"},
      {input: "10 20 30 40 0\n", expected: "Count = 4\nMax = 40\nMin = 10\nAverage = 25\n"},
      {input: "3 3 3 0 99\n", expected: "Count = 3\nMax = 3\nMin = 3\nAverage = 3\n"},
      {input: "100 -100 50 0\n", expected: "Count = 3\nMax = 100\nMin = -100\nAverage = 16.6667\n"}
    ],
    samples: 1
  }
  ]
});
