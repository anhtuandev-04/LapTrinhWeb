using System;

class Employee {
    private string name;
    private int age;

    // Hàm tạo mặc định
    public Employee() {
        name = "Vĩnh";
        age = 20;
    }

    // Hàm tạo có tham số
    public Employee(string varName, int varAge) {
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
        Employee objEmpOne = new Employee();

        // Sử dụng hàm tạo có tham số
        Employee objEmpTwo = new Employee("Vĩnh", 21);

        // Hiển thị thông tin từ đối tượng đầu tiên
        objEmpOne.ShowData();
        Console.WriteLine();

        // Hiển thị thông tin từ đối tượng thứ hai
        objEmpTwo.ShowData();
        
        // Đợi người dùng nhấn phím để kết thúc chương trình
        Console.ReadLine();
    }
}
