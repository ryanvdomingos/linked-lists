class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Adds a node to the beginning
  prepend(data) {
    let newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }

  // Adds a node to the end
  append(data) {
    let newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let tail = this.head;
    while (tail.next !== null) {
      tail = tail.next;
    }
    tail.next = newNode;
  }

  // Returns the total number of nodes
  size() {
    let count = 0;
    let current = this.head;
    while (current !== null) {
      count++;
      current = current.next;
    }
    return count;
  }

  // Removes the last node
  pop() {
    if (!this.head) return; // Empty list

    if (!this.head.next) {
      this.head = null; // List with only one node
      return;
    }

    let current = this.head;
    while (current.next.next !== null) {
      current = current.next;
    }

    current.next = null; // Disconnect the last node
  }

  // Returns true if the value is in the list
  contains(value) {
    let current = this.head;
    while (current !== null) {
      if (current.data === value) return true;
      current = current.next;
    }
    return false;
  }

  // Returns the index of the node containing value, or null if not found
  find(value) {
    let index = 0;
    let current = this.head;
    while (current !== null) {
      if (current.data === value) return index;
      current = current.next;
      index++;
    }
    return null;
  }

  // Prints the list in the required format: ( value ) -> ( value ) -> null
  toString() {
    let current = this.head;
    let stringList = "";

    while (current !== null) {
      stringList += `( ${current.data} ) -> `;
      current = current.next;
    }

    return stringList + "null";
  }
}

// === Testing the code ===
const testList = () => {
  const list = new LinkedList();

  console.log("Adding 1, 2, 3 to start; 4, 5, 6 to end:");
  list.prepend(1);
  list.prepend(2);
  list.prepend(3);
  list.append(4);
  list.append(5);
  list.append(6);
  console.log(list.toString()); // ( 3 ) -> ( 2 ) -> ( 1 ) -> ( 4 ) -> ( 5 ) -> ( 6 ) -> null

  console.log("\nSize of list:");
  console.log(list.size()); // 6

  console.log("\nRemoving last element (pop):");
  list.pop();
  console.log(list.toString()); // ( 3 ) -> ( 2 ) -> ( 1 ) -> ( 4 ) -> ( 5 ) -> null

  console.log("\nDoes it contain 4? (contains):");
  console.log(list.contains(4)); // true

  console.log("\nWhat index is 5 at? (find):");
  console.log(list.find(5)); // 4
};

testList();

module.export = LinkedList;
