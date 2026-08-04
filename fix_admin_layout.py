import glob
import re
import os

files = glob.glob('/Users/jeremynainggolan/Documents/Pixby/react-ideatax/resources/js/Pages/Admin/**/*Create.jsx', recursive=True) + \
        glob.glob('/Users/jeremynainggolan/Documents/Pixby/react-ideatax/resources/js/Pages/Admin/**/*Edit.jsx', recursive=True)

files = [f for f in files if 'component' not in f.lower()]

for file in files:
    with open(file, 'r') as f:
        content = f.read()
    
    # Replace container with w-100
    content = content.replace('className="container"', 'className="w-100"')
    
    # Replace row with w-100 m-0
    content = content.replace('className="row"', 'className="w-100 m-0"')
    
    # Replace col-12 border-1 with w-100
    content = content.replace('className="col-12 border-1"', 'className="w-100"')
    
    with open(file, 'w') as f:
        f.write(content)

print(f"Fixed {len(files)} files.")
