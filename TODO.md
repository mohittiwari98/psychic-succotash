# Supply Feature Updates - TODO List

## 1. Update SupplyProducts.jsx
- [x] Add quantityKg numeric input field
- [x] Add pricePerKg input field
- [x] Add automatic calculation display (total amount, company share 25%, farmer share 75%)
- [x] Add agreement selection dropdown

## 2. Update Supply Controller
- [x] Add automatic calculation of totalAmount = quantityKg * pricePerKg
- [x] Add calculation of companyShare = totalAmount * 0.25
- [x] Add calculation of farmerShare = totalAmount * 0.75
- [x] Link supply to agreement if exists
- [x] Update agreement totals when supply is created

## 3. Testing
- Need to test the flow: Create agreement -> Supply products -> See earnings updated
