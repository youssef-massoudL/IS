


--1 إنشاء قاعدة بيانات للتجربة
CREATE DATABASE CollegeDB;
GO
USE CollegeDB;
GO

-- جدول الطلاب
CREATE TABLE Students (
    StudentID INT IDENTITY PRIMARY KEY,
    FirstName NVARCHAR(20),
    LastName NVARCHAR(20),
    Age INT,
    Department NVARCHAR(30),
    GPA DECIMAL(3,2),
    IsActive BIT
);

--2 بيانات تجريبية
INSERT INTO Students (FirstName, LastName, Age, Department, GPA, IsActive) VALUES
('Ahmed', 'Hassan', 21, 'CS', 3.6, 1),
('Mona', 'Ali', 22, 'IS', 3.1, 1),
('Saad', 'Khaled', 23, 'IT', 2.7, 0),
('Sara', 'Ibrahim', 20, 'CS', 3.9, 1),
('Omar', 'Mostafa', 21, 'DS', 3.3, 1),
('Aya', 'Mahmoud', 22, 'IS', 2.5, 0);
GO




--الدوال الجاهزة - 🧮 1. Scalar Function

-- تحويل الاسم الأول إلى حروف كبيرة
SELECT FirstName, UPPER(FirstName) AS UpperName
FROM Students;

-- حساب طول الاسم الأخير
SELECT LastName, LEN(LastName) AS NameLength
FROM Students;

-- تقريب المعدل التراكمي لرقم عشري واحد
SELECT FirstName, GPA, ROUND(GPA, 1) AS RoundedGPA
FROM Students;

-- إظهار التاريخ الحالي
SELECT GETDATE() AS CurrentDate;


--Aggregate Functions

-- عدد الطلاب 📊 2. 
SELECT COUNT(*) AS TotalStudents FROM Students;

-- متوسط المعدل التراكمي
SELECT AVG(GPA) AS AverageGPA FROM Students;

-- أعلى وأقل معدل
SELECT MAX(GPA) AS MaxGPA, MIN(GPA) AS MinGPA FROM Students;

-- عدد الطلاب النشطين
SELECT COUNT(*) AS ActiveStudents
FROM Students
WHERE IsActive = 1;



SELECT FirstName + ' ' + LastName AS FullName
FROM Students;



CREATE FUNCTION fn_GetFullName(@fName NVARCHAR(20), @lName NVARCHAR(20))
RETURNS NVARCHAR(50)
AS
BEGIN
    RETURN @fName + ' ' + @lName
END;
GO

SELECT dbo.fn_GetFullName(FirstName, LastName) AS FullName
FROM Students;





CREATE FUNCTION fn_GetStudentGrade(@GPA DECIMAL(3,2))
RETURNS NVARCHAR(20)
AS
BEGIN
    DECLARE @Grade NVARCHAR(20);

    IF @GPA >= 3.5
        SET @Grade = 'Excellent';
    ELSE IF @GPA >= 3.0
        SET @Grade = 'Very Good';
    ELSE IF @GPA >= 2.5
        SET @Grade = 'Good';
    ELSE
        SET @Grade = 'Weak';

    RETURN @Grade;
END;
GO


SELECT 
    FirstName,
    GPA,
    dbo.fn_GetStudentGrade(GPA) AS Grade
FROM Students;





--🧩 3. Table-Valued Function

CREATE FUNCTION fn_ActiveStudents()
RETURNS TABLE
AS
RETURN (
    SELECT StudentID, FirstName, LastName, Department, GPA
    FROM Students
    WHERE IsActive = 1
);
GO


SELECT * FROM fn_ActiveStudents();
SELECT * FROM fn_ActiveStudents();
SELECT * FROM fn_ActiveStudents();






--🧰 3. Multi-Statement Table-Valued Function

CREATE FUNCTION fn_Students(@nameType VARCHAR(20))
RETURNS @Result TABLE (
    StudentID INT PRIMARY KEY,
    StudentName NVARCHAR(60)
)
AS
BEGIN
    IF (@nameType = 'ShortName')
        INSERT @Result
        SELECT StudentID, FirstName
        FROM Students;

    ELSE IF (@nameType = 'FullName')
        INSERT @Result
        SELECT StudentID, FirstName + ' ' + LastName
        FROM Students;

    RETURN;
END;
GO



-- لو عايز الاسم الأول فقط
SELECT * FROM fn_Students('ShortName');

-- لو عايز الاسم الكامل
SELECT * FROM fn_Students('FullName');







--⚙️ 5. System Functions
SELECT db_name() AS CurrentDatabase;
SELECT @@VERSION AS SQLVersion;
SELECT  GETDATE() AS NextYearDate;
SELECT DATEADD(YEAR, 1, GETDATE()) AS NextYearDate;
SELECT CONVERT(VARCHAR(10), GETDATE(), 103) AS FormattedDate;



