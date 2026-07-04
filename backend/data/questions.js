const questions = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    description:
      'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Only one valid answer exists.'],
    testCases: [{ input: '[2,7,11,15]\n9', expectedOutput: '[0,1]' }, { input: '[3,2,4]\n6', expectedOutput: '[1,2]' }],
    starterCode: {
      javascript: 'function twoSum(nums, target) {\n  // Your code here\n}\n',
      python: 'def two_sum(nums, target):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 2,
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    description:
      'Given a string s containing just the characters "(", ")", "{", "}", "[" and "]", determine if the input string is valid. An input string is valid if open brackets are closed in the correct order.',
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only "()[]{}"'],
    testCases: [{ input: '()', expectedOutput: 'true' }, { input: '(]', expectedOutput: 'false' }],
    starterCode: {
      javascript: 'function isValid(s) {\n  // Your code here\n}\n',
      python: 'def is_valid(s):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public boolean isValid(String s) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    bool isValid(string s) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 3,
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    description:
      'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list and return the head of the merged linked list.',
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' },
    ],
    constraints: ['The number of nodes in both lists is in the range [0, 50]', '-100 <= Node.val <= 100'],
    testCases: [{ input: '[1,2,4]\n[1,3,4]', expectedOutput: '[1,1,2,3,4,4]' }],
    starterCode: {
      javascript: 'function mergeTwoLists(list1, list2) {\n  // Your code here\n}\n',
      python: 'def merge_two_lists(list1, list2):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 4,
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    description:
      'You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy and a different day in the future to sell. Return the maximum profit.',
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.' },
      { input: 'prices = [7,6,4,3,1]', output: '0' },
    ],
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    testCases: [{ input: '[7,1,5,3,6,4]', expectedOutput: '5' }, { input: '[7,6,4,3,1]', expectedOutput: '0' }],
    starterCode: {
      javascript: 'function maxProfit(prices) {\n  // Your code here\n}\n',
      python: 'def max_profit(prices):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int maxProfit(int[] prices) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 5,
    title: 'Valid Anagram',
    difficulty: 'Easy',
    description:
      'Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word formed by rearranging the letters of a different word.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' },
    ],
    constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters.'],
    testCases: [{ input: 'anagram\nnagaram', expectedOutput: 'true' }, { input: 'rat\ncar', expectedOutput: 'false' }],
    starterCode: {
      javascript: 'function isAnagram(s, t) {\n  // Your code here\n}\n',
      python: 'def is_anagram(s, t):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public boolean isAnagram(String s, String t) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 6,
    title: 'Maximum Subarray',
    difficulty: 'Easy',
    description:
      "Given an integer array nums, find the subarray with the largest sum, and return its sum. This is Kadane's algorithm problem.",
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
      { input: 'nums = [1]', output: '1' },
    ],
    constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    testCases: [{ input: '[-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6' }],
    starterCode: {
      javascript: 'function maxSubArray(nums) {\n  // Your code here\n}\n',
      python: 'def max_sub_array(nums):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int maxSubArray(int[] nums) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 7,
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    description:
      'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1=2 or 2=2' },
      { input: 'n = 3', output: '3' },
    ],
    constraints: ['1 <= n <= 45'],
    testCases: [{ input: '2', expectedOutput: '2' }, { input: '3', expectedOutput: '3' }],
    starterCode: {
      javascript: 'function climbStairs(n) {\n  // Your code here\n}\n',
      python: 'def climb_stairs(n):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int climbStairs(int n) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int climbStairs(int n) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 8,
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
    ],
    constraints: ['The number of nodes in the list is the range [0, 5000]', '-5000 <= Node.val <= 5000'],
    testCases: [{ input: '[1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]' }],
    starterCode: {
      javascript: 'function reverseList(head) {\n  // Your code here\n}\n',
      python: 'def reverse_list(head):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 9,
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    description:
      'Given a string s, find the length of the longest substring without repeating characters.',
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: '1' },
    ],
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
    testCases: [{ input: 'abcabcbb', expectedOutput: '3' }, { input: 'bbbbb', expectedOutput: '1' }],
    starterCode: {
      javascript: 'function lengthOfLongestSubstring(s) {\n  // Your code here\n}\n',
      python: 'def length_of_longest_substring(s):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 10,
    title: 'Container With Most Water',
    difficulty: 'Medium',
    description:
      'You are given an integer array height of length n. Find two lines that together with the x-axis form a container that holds the most water.',
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' },
      { input: 'height = [1,1]', output: '1' },
    ],
    constraints: ['n == height.length', '2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
    testCases: [{ input: '[1,8,6,2,5,4,8,3,7]', expectedOutput: '49' }],
    starterCode: {
      javascript: 'function maxArea(height) {\n  // Your code here\n}\n',
      python: 'def max_area(height):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int maxArea(int[] height) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 11,
    title: '3Sum',
    difficulty: 'Medium',
    description:
      'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.',
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', output: '[]' },
    ],
    constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
    testCases: [{ input: '[-1,0,1,2,-1,-4]', expectedOutput: '[[-1,-1,2],[-1,0,1]]' }],
    starterCode: {
      javascript: 'function threeSum(nums) {\n  // Your code here\n}\n',
      python: 'def three_sum(nums):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 12,
    title: 'Group Anagrams',
    difficulty: 'Medium',
    description:
      'Given an array of strings strs, group the anagrams together. You can return the answer in any order.',
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
    ],
    constraints: ['1 <= strs.length <= 10^4', '0 <= strs[i].length <= 100'],
    testCases: [{ input: '["eat","tea","tan","ate","nat","bat"]', expectedOutput: 'grouped anagrams' }],
    starterCode: {
      javascript: 'function groupAnagrams(strs) {\n  // Your code here\n}\n',
      python: 'def group_anagrams(strs):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 13,
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    description:
      'Given the root of a binary tree, return the level order traversal of its nodes values (from left to right, level by level).',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 2000]', '-1000 <= Node.val <= 1000'],
    testCases: [{ input: '[3,9,20,null,null,15,7]', expectedOutput: '[[3],[9,20],[15,7]]' }],
    starterCode: {
      javascript: 'function levelOrder(root) {\n  // Your code here\n}\n',
      python: 'def level_order(root):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 14,
    title: 'Coin Change',
    difficulty: 'Medium',
    description:
      'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins needed to make up that amount.',
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
    ],
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    testCases: [{ input: '[1,2,5]\n11', expectedOutput: '3' }],
    starterCode: {
      javascript: 'function coinChange(coins, amount) {\n  // Your code here\n}\n',
      python: 'def coin_change(coins, amount):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 15,
    title: 'LRU Cache',
    difficulty: 'Medium',
    description:
      'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement LRUCache class with get(key) and put(key, value) methods.',
    examples: [
      { input: '["LRUCache","put","put","get","put","get","put","get","get","get"]', output: '[[],[],[],[1],[],[-1],[],[3],[4]]' },
    ],
    constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4'],
    testCases: [{ input: 'capacity=2, operations', expectedOutput: 'LRU cache results' }],
    starterCode: {
      javascript: 'class LRUCache {\n  constructor(capacity) {\n    // Your code here\n  }\n  get(key) {}\n  put(key, value) {}\n}\n',
      python: 'class LRUCache:\n    def __init__(self, capacity):\n        pass\n    def get(self, key):\n        pass\n    def put(self, key, value):\n        pass\n',
      java: 'class LRUCache {\n    public LRUCache(int capacity) {}\n    public int get(int key) {}\n    public void put(int key, int value) {}\n}\n',
      cpp: 'class LRUCache {\npublic:\n    LRUCache(int capacity) {}\n    int get(int key) {}\n    void put(int key, int value) {}\n};\n',
    },
  },
  {
    id: 16,
    title: 'Merge k Sorted Lists',
    difficulty: 'Hard',
    description:
      'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', output: '[]' },
    ],
    constraints: ['k == lists.length', '0 <= k <= 10^4', '0 <= lists[i].length <= 500'],
    testCases: [{ input: '[[1,4,5],[1,3,4],[2,6]]', expectedOutput: '[1,1,2,3,4,4,5,6]' }],
    starterCode: {
      javascript: 'function mergeKLists(lists) {\n  // Your code here\n}\n',
      python: 'def merge_k_lists(lists):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public ListNode mergeKLists(ListNode[] lists) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    ListNode* mergeKLists(vector<ListNode*>& lists) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 17,
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    description:
      'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' },
      { input: 'height = [4,2,0,3,2,5]', output: '9' },
    ],
    constraints: ['n == height.length', '1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
    testCases: [{ input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expectedOutput: '6' }],
    starterCode: {
      javascript: 'function trap(height) {\n  // Your code here\n}\n',
      python: 'def trap(height):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int trap(int[] height) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int trap(vector<int>& height) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 18,
    title: 'Word Ladder',
    difficulty: 'Hard',
    description:
      'A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence where only one letter is changed at a time. Return the length of the shortest transformation sequence, or 0 if no such sequence exists.',
    examples: [
      { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: '5' },
    ],
    constraints: ['1 <= beginWord.length <= 10', 'endWord.length == beginWord.length', '1 <= wordList.length <= 5000'],
    testCases: [{ input: 'hit\ncog\n["hot","dot","dog","lot","log","cog"]', expectedOutput: '5' }],
    starterCode: {
      javascript: 'function ladderLength(beginWord, endWord, wordList) {\n  // Your code here\n}\n',
      python: 'def ladder_length(begin_word, end_word, word_list):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 19,
    title: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    description:
      'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).',
    examples: [
      { input: 'nums1 = [1,3], nums2 = [2]', output: '2.00000' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.50000' },
    ],
    constraints: ['nums1.length == m', 'nums2.length == n', '0 <= m <= 1000', '0 <= n <= 1000'],
    testCases: [{ input: '[1,3]\n[2]', expectedOutput: '2.0' }],
    starterCode: {
      javascript: 'function findMedianSortedArrays(nums1, nums2) {\n  // Your code here\n}\n',
      python: 'def find_median_sorted_arrays(nums1, nums2):\n    # Your code here\n    pass\n',
      java: 'class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        // Your code here\n    }\n}\n',
      cpp: 'class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        // Your code here\n    }\n};\n',
    },
  },
  {
    id: 20,
    title: 'Serialize and Deserialize Binary Tree',
    difficulty: 'Hard',
    description:
      'Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work.',
    examples: [
      { input: 'root = [1,2,3,null,null,4,5]', output: 'serialized and deserialized tree' },
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^4]', '-1000 <= Node.val <= 1000'],
    testCases: [{ input: '[1,2,3,null,null,4,5]', expectedOutput: 'same tree after serialize/deserialize' }],
    starterCode: {
      javascript: 'function serialize(root) {\n  // Your code here\n}\nfunction deserialize(data) {\n  // Your code here\n}\n',
      python: 'def serialize(root):\n    # Your code here\n    pass\ndef deserialize(data):\n    # Your code here\n    pass\n',
      java: 'public class Codec {\n    public String serialize(TreeNode root) {}\n    public TreeNode deserialize(String data) {}\n}\n',
      cpp: 'class Codec {\npublic:\n    string serialize(TreeNode* root) {}\n    TreeNode* deserialize(string data) {}\n};\n',
    },
  },
];

module.exports = questions;
