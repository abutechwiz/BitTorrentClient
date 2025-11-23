So in this project I'm going to build my own bit torrent client in node.js



So first and foremost we've got to read the torrent file, so I will be using the fs inbuilt library to read the
content of the torrent file

So whenever I'm trying to read a file or using sockets to receive the data, its always a buffer, so
what really is a buffer
- A buffer is a container for raw bytes,1 byte will be equal to 8 bits, a bit can be 0 or 1 and 
- So far we've worked with data types like string, boolean, numbers. But outside the node.js ecosystem we cannot use this, we need a common ground, that's why we use buffers, which is data in raw bytes format
- But in node.js for better readability and managing the bytes, the buffer data is always in hexadecimal format
- Any binary data(8 digit) can be shown in 2 digit hexadecimal numbers. That's why we could also see some letters
https://allenkim67.github.io/programming/2016/05/17/nodejs-buffer-tutorial.html
    - To convert this buffer we can convert it to the utf-8 format itself
    #UTF-8
    - It is the most commonly used encoding format in the world
    - It can represent any english character using a single byte
    - For character outside this range which can be symbols, emojis, special characters, it uses 2 to 4 bytes

Bencoding
- Bencode is the data format the torrent file is in. It is similiar JSON, but has its own specifications.
- A string can be represented in "string length encoded in base 10 ASCII": "string" example is "spam"
- A integer can be represented in i"integer encoded in base 10 ASCII"e, i3e, there is beginning delimiter "i" and ending delimiter "e"
- A list can be represented l<bencoded values>e The initial l and trailing e are beginning and ending delimiters. Lists may contain any bencoded type, including integers, strings, dictionaries, and even lists within other lists.Example: l4:spam4:eggse represents the list of two strings: [ "spam", "eggs" ]
- Dictionaries are encoded as follows: d<bencoded string><bencoded element>e Example: d3:cow3:moo4:spam4:eggse represents the dictionary { "cow" => "moo", "spam" => "eggs" }