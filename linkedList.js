class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Metodo para adicionar elemntos no inicio
  addFirst(data) {
    let newNode = new ListNode(data);
    newNode.next = this.head;
    this.head = newNode;
  }

  // Metodo para adicionar elementos no final
  addLast(data) {
    let newNode = new ListNode(data);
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

  // Metodo para remover elementos, buscar elementos, etc.
  printList() {
    let current = this.head;
    while (current !== null) {
      console.log({ current: current.data, next: current.next });
      current = current.next;
    }
  }
}

const testList = () => {
  const list = new LinkedList();
  list.addFirst(1);
  list.addFirst(2);
  list.addFirst(3);
  list.addLast(4);
  list.addLast(5);
  list.addLast(6);
  list.printList();
};

testList();
