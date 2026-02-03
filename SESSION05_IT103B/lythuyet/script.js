console.log("Hello");

// Cách khởi tạo mảng

let listNumber = [1, 2, 3, 4, 5, 6];
let number = [];
// let sum = 0;
// for (let index = 0; index < listNumber.length; index++) {
//   console.log(`Phần tử thứ ${index + 1}: ${listNumber[index]}`);
//   sum += listNumber[index];
// }
// console.log(sum / listNumber.length.toFixed(2));

// lấy giá trị trong mảng
// lấy tại chỉ số thứ 3 (index = 3)
//  tại phần tử thứ 3 (index = 2);
// console.log(listNumber[3]);

// cập  nhật giá trị trong mảng
// cập nhật tại phần tử thứ 5 (index = 4)

// listNumber[4] = 10;

// console.log(` Phần tử thứ 5 sau khi cập nhật: ${listNumber[4]}`);

// xóa giá trị trong mảng
// Xóa tại đầu mảng : shift()
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.shift();
// console.log(`${listNumber} : ${listNumber.length}`);

// xóa phần tử tại vị trí cuối mảng
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.pop();
// listNumber.pop();
// listNumber.pop();
// console.log(`${listNumber} : ${listNumber.length}`);

// xóa phần tử tại vị trí bất kì
// listNumber.splice(4,0);
// console.log(listNumber);

// thêm giá trị vào mảng
// thêm vào đầu: unshift
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.unshift(2);
// console.log(`${listNumber} : ${listNumber.length}`);

// thêm vào cuối mảng: push

console.log(`${listNumber} : ${listNumber.length}`);
listNumber.push(2);
console.log(`${listNumber} : ${listNumber.length}`);

// thêm tại vị trí bất kì

// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.splice(5, 0, 1000);
// console.log(`${listNumber} : ${listNumber.length}`);

// for (const index in listNumber) {
//   console.log(index);
// }
// for (const index of listNumber) {
//   console.log(index);
// }

console.log(` Số 3 có trong mảng hay không: ${listNumber.includes(3)}`);

let name_1 = ["quocTuan"];
// console.log(name.join(""));

console.log(
  ` Tên của bạn có bắt đầu bằng chữ Quốc không: ${name_1.startWidth("quoc")}`,
);
