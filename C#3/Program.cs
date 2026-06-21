using System;
class Program{
    static void Main(){
        //tao mang so nguyen
        int[] arrint={5,6,2,3,55,23,67,8,10};
        Array.Sort(arrint); //xep mang
        Console.WriteLine("Mang sau khi xep: ");
        for(int i=0;i<arrint.Length;i++){
            Console.WriteLine($"mang nguyen thu[{i}] : {arrint[i]}");
        }
        //dung BinarySearch
        int index=Array.BinarySearch(arrint, 5);
        Console.WriteLine("Vi tri cua ptu 5 trong mang thu: " + index);

    }
}