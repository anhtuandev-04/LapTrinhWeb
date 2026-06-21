// Viết một chương trình để hiển thị tên và tuổi của một người. 
// Sử dụng một hàm tạo mặc định để gán giá trị cho các biến tên và tuổi. 
// Sử dụng một hàm tạo tham số để truyền giá trị của tên và tuổi. 
// Một phương thức duy nhất sẽ hiển thị các giá trị từ cả hai hàm tạo.
using System;
class Person {
    private string name;
    private int age;

    // Hàm tạo mặc định
    public Person() {
        name = "Vĩnh";
        age = 20;
    }

    // Hàm tạo có tham số
    public Person(string varName, int varAge) {
        name = varName;
        age = varAge;
    }

    // Phương thức hiển thị dữ liệu
    public void ShowData() {
        Console.WriteLine("Name: " + name);
        Console.WriteLine("Age: " + age);
    }

    static void Main() {
        // Sử dụng hàm tạo mặc định
        Person objEmpOne = new Person();

        // Sử dụng hàm tạo có tham số
        Person objEmpTwo = new Person("Vĩnh", 21);

        // Hiển thị thông tin từ đối tượng đầu tiên
        objEmpOne.ShowData();
        Console.WriteLine();

        // Hiển thị thông tin từ đối tượng thứ hai
        objEmpTwo.ShowData();
        
        // Đợi người dùng nhấn phím để kết thúc chương trình
        Console.ReadLine();
    }
}


