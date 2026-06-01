import mysql.connector as sql
conn=sql.connect(host="localhost", user="root", passwd="manager",database="dvd")
if conn.is_connected():
    print("connected")
    
c1=conn.cursor()
c1.execute('use dvd')
print("table created")

v_user_id=int(input("enter id:"))
v_passwd=int(input("enter password:"))
v_name=input("enter ur name")

V_SQL_INSERT="insert into login values("+str(v_user_id)+","+str(v_passwd)+",'"+v_name+"')"
c1.execute(V_SQL_INSERT)
print("LOGIN DONE")

