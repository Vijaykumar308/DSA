import {BinaryTree, TreeTraversal} from "../dsalib/src/index.js";

const tree = BinaryTree.fromArray([1,2,3,4,5,6,7,8,9,10]);

tree.prettyPrint();


function maxHight(root) {

   function func(root) {
        if(root === null) return 0;

        return 1 + Math.max(func(root.left), func(root.right));
   }

    return func(root);
}

console.log(maxHight(tree.root));