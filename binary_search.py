class Solution(object):
    def binary_search(nums, target):
        left = 0
        right = len(nums)


        while left < right:
            mid = int((left + right) / 2)

            if nums[mid] == target:
                print(mid)
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid
        return -1

a = [-1,0,3,5,9,12]

Solution.binary_search(a, 9)
