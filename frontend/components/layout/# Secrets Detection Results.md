# Secrets Detection Results

⚠️ Found 5 potential secret(s):

## 📄 backend/app/core/dependencies.py (1 secret(s))

### TOKEN (1)

- Line 20, Column 13
  Key: token
  Type: Generic token
  Confidence: medium
  Value: credenti… (23 chars)
  Context: token = credenti… (23 chars)

## 📄 backend/app/models/user.py (1 secret(s))

### PASSWORD (1)

- Line 14, Column 22
  Key: hashed_password
  Type: Password
  Confidence: medium
  Value: Mappe… (11 chars)
  Context: hashed_password: Mappe… (11 chars) = mapped_column(String(255))

## 📄 backend/app/repositories/user.py (2 secret(s))

### PASSWORD (2)

- Line 9, Column 65
  Key: hashed_… (15 chars)
  Type: Password
  Confidence: high
  Value: hashed_p… (16 chars)
  Context: …= User(username=username, email=email, hashed_… (15 chars)=hashed_p… (16 chars)

- Line 61, Column 28
  Key: hashed_… (15 chars)
  Type: Password
  Confidence: high
  Value: hashed_… (15 chars)
  Context: user.hashed_… (15 chars) = hashed_… (15 chars)

## 📄 backend/app/services/auth.py (1 secret(s))

### PASSWORD (1)

- Line 28, Column 16
  Key: password
  Type: Password
  Confidence: high
  Value: verify_p… (30 chars)
  Context: password = verify_p… (30 chars) users.hashed_password)


---

# Warnings

- Not read: dependency folders, build output, caches and lockfiles; images, fonts, archives and other binary files; 2 file(s) ignored by .gitignore. The `secrets-le.workspace.*` settings change this.

---

# Metadata

Processing Time: 172.00ms