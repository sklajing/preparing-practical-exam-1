// ชุดที่ 4: 5 problems. (Solutions are not included in this repository.)
window.SETS=window.SETS||[];
window.SETS.push({
  name: "ชุดที่ 4",
  problems: [
  {
    id: "s4q1",
    title: "บวก ลบ ศูนย์ และคู่ คี่",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> รับจำนวนเต็ม n แล้วจำแนกประเภท<br>
<b>Output:</b> หนึ่งในข้อความ <code>Zero</code>, <code>Positive Even</code>, <code>Positive Odd</code>, <code>Negative Even</code>, <code>Negative Odd</code>`,
    flow: `flowchart TD
S(["Start"]) --> I[/"read n"/]
I --> Z{"n == 0 ?"}
Z -->|Yes| PZ[/"print Zero"/]
Z -->|No| P{"n > 0 ?"}
P -->|Yes| PE{"n % 2 == 0 ?"}
PE -->|Yes| A[/"print Positive Even"/]
PE -->|No| B[/"print Positive Odd"/]
P -->|No| NE{"n % 2 == 0 ?"}
NE -->|Yes| C[/"print Negative Even"/]
NE -->|No| D[/"print Negative Odd"/]
PZ --> E(["End"])
A --> E
B --> E
C --> E
D --> E`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "0\n", expected: "Zero\n"},
      {input: "8\n", expected: "Positive Even\n"},
      {input: "7\n", expected: "Positive Odd\n"},
      {input: "-4\n", expected: "Negative Even\n"},
      {input: "-9\n", expected: "Negative Odd\n"},
      {input: "1\n", expected: "Positive Odd\n"},
      {input: "-1\n", expected: "Negative Odd\n"}
    ],
    samples: 1
  },
  {
    id: "s4q2",
    title: "อนุกรมฟีโบนัชชี",
    kind: "fix", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["while"],
    body: `รับจำนวนเต็ม <code>N</code> (N ≥ 1) แล้วแสดงเลขฟีโบนัชชี N ตัวแรก (1 1 2 3 5 ...) คั่นด้วยเว้นวรรค จบด้วยขึ้นบรรทัดใหม่ (ไม่ต้องมีเว้นวรรคท้ายบรรทัด)<br>
โค้ดด้านล่างมีข้อผิดพลาด<b>ทั้ง syntax และ logic</b> จงแก้ให้ถูกต้อง`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int N;
    cin >> N;
    int a = 1, b = 1;
    int count = 1;
    while (count <= N) {
        cout << a;
        if (count < N) cout << " ";
        int next = a + b;
        a = b;
        b = next
        count++;
    }
    cout << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1\n", expected: "1\n"},
      {input: "2\n", expected: "1 1\n"},
      {input: "5\n", expected: "1 1 2 3 5\n"},
      {input: "10\n", expected: "1 1 2 3 5 8 13 21 34 55\n"},
      {input: "3\n", expected: "1 1 2\n"},
      {input: "15\n", expected: "1 1 2 3 5 8 13 21 34 55 89 144 233 377 610\n"}
    ],
    samples: 1
  },
  {
    id: "s4q3",
    title: "ค้นหาข้อมูลใน array",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["array","if-else"],
    body: `รับจำนวนเต็ม <code>n</code> แล้วรับจำนวนเต็ม n ตัวเก็บใน array จากนั้นรับค่าที่ต้องการค้นหา <code>x</code> แสดง<b>จำนวนครั้งที่พบ x</b> และ<b>ตำแหน่ง (index เริ่มที่ 0) ที่พบครั้งแรก</b> ถ้าไม่พบให้แสดง <code>-1</code><br>
เติมโค้ดในช่อง <code>_____</code> ให้ถูกต้อง<br>
<b>Input:</b> n, ข้อมูล n ตัว, แล้วตามด้วย x<br>
<b>Output:</b> <code>Count = จำนวน</code> และ <code>First index = ตำแหน่ง</code>`,
    starter: `#include <iostream>
using namespace std;

int main() {
    int a[100], n, x, count = 0, first = _____;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    cin >> x;
    for (int i = 0; i < n; i++) {
        if (a[i] _____ x) {
            count++;
            if (first == -1) {
                first = _____;
            }
        }
    }
    cout << "Count = " << count << endl;
    cout << "First index = " << first << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "6\n4 7 4 1 4 9\n4\n", expected: "Count = 3\nFirst index = 0\n"},
      {input: "5\n1 2 3 4 5\n9\n", expected: "Count = 0\nFirst index = -1\n"},
      {input: "1\n5\n5\n", expected: "Count = 1\nFirst index = 0\n"},
      {input: "7\n3 3 3 3 3 3 3\n3\n", expected: "Count = 7\nFirst index = 0\n"},
      {input: "5\n9 8 7 6 5\n5\n", expected: "Count = 1\nFirst index = 4\n"},
      {input: "4\n-1 0 -1 2\n-1\n", expected: "Count = 2\nFirst index = 0\n"}
    ],
    samples: 1
  },
  {
    id: "s4q4",
    title: "รากของสมการกำลังสอง",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["cmath","function","if-else"],
    body: `หารากของสมการ <code>ax² + bx + c = 0</code> เมื่อ a ≠ 0 โดยหาค่า discriminant D = b² − 4ac<br>
ถ้า D &lt; 0 พิมพ์ <code>No real roots</code> ถ้า D ≥ 0 พิมพ์ <code>x1 = ค่า</code> (รากที่มากกว่า) และ <code>x2 = ค่า</code> (รากที่น้อยกว่า) (แสดงด้วย cout ปกติ ไม่ต้องกำหนดจำนวนทศนิยม)<br>
เติมโค้ดในช่อง <code>_____</code> &nbsp; <b>Input:</b> a b c`,
    starter: `#include <iostream>
#include <cmath>
using namespace std;

double discriminant(double a, double b, double c) {
    return _____(b, 2) - 4 * a * c;
}

int main() {
    double a, b, c;
    cin >> a >> b >> c;
    double D = discriminant(a, b, c);
    if (D < _____) {
        cout << "No real roots" << endl;
    } else {
        double x1 = (-b + _____(D)) / (2 * a);
        double x2 = (-b - sqrt(D)) / (2 * a);
        cout << "x1 = " << max(x1, x2) << endl;
        cout << "x2 = " << min(x1, x2) << endl;
    }
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "1 -3 2\n", expected: "x1 = 2\nx2 = 1\n"},
      {input: "1 2 1\n", expected: "x1 = -1\nx2 = -1\n"},
      {input: "1 0 1\n", expected: "No real roots\n"},
      {input: "2 4 -6\n", expected: "x1 = 1\nx2 = -3\n"},
      {input: "-1 0 4\n", expected: "x1 = 2\nx2 = -2\n"},
      {input: "1 1 -1\n", expected: "x1 = 0.618034\nx2 = -1.61803\n"}
    ],
    samples: 1
  },
  {
    id: "s4q5",
    title: "นับจำนวนคำและคำที่ยาวที่สุด",
    kind: "fill", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["string","while"],
    body: `รับประโยค 1 บรรทัด (คำคั่นด้วยเว้นวรรค 1 ช่องเสมอ ไม่มีเว้นวรรคหัวท้าย และมีอย่างน้อย 1 คำ) นับจำนวนคำ และหาความยาวของคำที่ยาวที่สุด<br>
เติมโค้ดในช่อง <code>_____</code><br>
<b>Output:</b> <code>Words = จำนวนคำ</code> และ <code>Longest = ความยาว</code>`,
    starter: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);
    int words = 1;
    int current = 0;
    int longest = 0;
    int i = 0;
    while (i < line.length()) {
        if (line[i] == _____) {
            words++;
            current = 0;
        } else {
            current++;
            if (current > longest) {
                longest = _____;
            }
        }
        _____;
    }
    cout << "Words = " << words << endl;
    cout << "Longest = " << longest << endl;
    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "Hello\n", expected: "Words = 1\nLongest = 5\n"},
      {input: "I love C plus plus\n", expected: "Words = 5\nLongest = 4\n"},
      {input: "programming is fun\n", expected: "Words = 3\nLongest = 11\n"},
      {input: "a bb ccc dddd\n", expected: "Words = 4\nLongest = 4\n"},
      {input: "Chiang Mai University Engineering\n", expected: "Words = 4\nLongest = 11\n"}
    ],
    samples: 1
  },
  {
    id: "s4q6",
    title: "นับจำนวนเฉพาะ",
    kind: "flow", // flow = เขียนตาม flowchart, fix = แก้โค้ด, fill = เติมโค้ด
    tags: ["function","while","if-else"],
    body: `เขียนโปรแกรมตาม <b>flowchart</b> ทั้งสองส่วน: ฟังก์ชัน <code>isPrime(n)</code> และส่วน <code>main</code> รับ N (N ≥ 2) แล้วนับจำนวนเฉพาะตั้งแต่ 2 ถึง N และหาจำนวนเฉพาะตัวที่มากที่สุดที่ไม่เกิน N<br>
<b>Output:</b> <code>Count = จำนวน</code> และ <code>Largest = ค่า</code>`,
    flow: `flowchart TD
subgraph F["function isPrime(n) returns bool"]
FS(["Start"]) --> F1{"n < 2 ?"}
F1 -->|Yes| FF(["return false"])
F1 -->|No| F2["d = 2"]
F2 --> F3{"d * d <= n ?"}
F3 -->|Yes| F4{"n % d == 0 ?"}
F4 -->|Yes| FF
F4 -->|No| F5["d = d + 1"]
F5 --> F3
F3 -->|No| FT(["return true"])
end
subgraph M["main"]
S(["Start"]) --> I[/"read N"/]
I --> A["count = 0 , largest = 0 , i = 2"]
A --> W{"i <= N ?"}
W -->|Yes| P{"isPrime(i) ?"}
P -->|Yes| U["count = count + 1<br/>largest = i"]
P -->|No| N["i = i + 1"]
U --> N
N --> W
W -->|No| O[/"print Count = count<br/>print Largest = largest"/]
O --> E(["End"])
end`, // Mermaid flowchart
    starter: `#include <iostream>
using namespace std;

// เขียนฟังก์ชัน isPrime ตาม flowchart


int main() {
    int N, count, largest, i;
    // เขียนโค้ดตาม flowchart


    return 0;
}
`, // starter code shown to the student
    tests: [ // hidden test cases: stdin -> expected output
      {input: "2\n", expected: "Count = 1\nLargest = 2\n"},
      {input: "10\n", expected: "Count = 4\nLargest = 7\n"},
      {input: "30\n", expected: "Count = 10\nLargest = 29\n"},
      {input: "100\n", expected: "Count = 25\nLargest = 97\n"},
      {input: "97\n", expected: "Count = 25\nLargest = 97\n"},
      {input: "98\n", expected: "Count = 25\nLargest = 97\n"},
      {input: "1000\n", expected: "Count = 168\nLargest = 997\n"}
    ],
    samples: 1
  }
  ]
});
