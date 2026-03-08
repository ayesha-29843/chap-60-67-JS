//i) What is node type of element having id "form-content"
var form$content = document.getElementById("form-content");
var node_type = form$content.nodeType;
console.log(node_type);

//ii)show node type of element having id last name and its child node 
var lname = document.getElementById("last-name");
console.log(lname.childNodes);

//iii)update child node of element having id last name
var update_childNode = (lname.nodeValue = "IT");
console.log(update_childNode);

//iv)get first and last child id of main content  
var getting_F_Child = mainContent.firstElementChild;
var getting_L_Child = mainContent.lastElementChild;
console.log(getting_F_Child);
console.log(getting_L_Child);

//v)get next and previous sibling id of last name 
var find_next = lname.nextSibling;
console.log(find_next);
var find_previous = lname.previousSibling;
console.log(find_previous);

//vi)get parent node and node type of element having id email
var email = document.getElementById("email");

var findParent = email.parentNode
var findNodeType = email.nodeType
console.log(findNodeType);

console.log(findParent);