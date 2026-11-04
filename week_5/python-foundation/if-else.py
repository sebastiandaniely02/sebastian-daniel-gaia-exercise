age=20
if age >= 18: 
    print("Adult.")
else: 
    print("Minor.")

# age = int(input("Enter your age: "))
age = 21
if age >= 18 and age <= 20:
    print("Freshman")
elif age > 20 and age <=22:
    print("Sophomore")
elif age > 22: 
    print("Graduate")
else:
    print("Minor")
