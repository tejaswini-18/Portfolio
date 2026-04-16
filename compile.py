'''the required gcc version to compile the following code is
gcc version 9.4.0
in your final code vary n from 1 to 200 '''
import os
from datetime import datetime as dt, timedelta
def main():
	start_time = dt.now()
	n=5						#vary n from 1 to 200 in final code
	command="./a.out "+str(n)
	os.system(command)
	end_time = dt.now()
	execution_time= (end_time-start_time)/timedelta(microseconds=1)
	print("execution_time = ",execution_time)
if __name__ == '__main__':
	main()