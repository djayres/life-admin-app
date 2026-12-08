import random, datetime as dt
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
random.seed(7)
start=dt.date(2026,9,1); end=dt.date(2026,11,28)
tx=[]
def add(d,desc,out=0,inn=0): tx.append((d,desc,out,inn))
months=[(2026,9),(2026,10),(2026,11)]
for y,m in months:
    D=lambda day: dt.date(y,m,day)
    add(D(1),"DD TAMARTON DC CTAX CT-3301889",178.00)
    add(D(1),"DD VEHICLE TAX AB19KLM",15.75)
    add(D(1),"DD SPLASH ACADEMY SWIM",38.00)
    add(D(3),"CARD TUNEBOX MUSIC LONDON",11.99)
    add(D(4),"DD PAWSCOVER PET INS PC-55120",16.40)
    add(D(8),"DD TAMAR ENERGY TE-900314",142.00)
    add(D(9),"CARD CLOUDSAFE STORAGE",2.99)
    add(D(10),"DD COASTLINE GYM",29.00)
    add(D(12),"CARD STREAMLY.COM",10.99)
    add(D(15),"DD FIBRELINK BROADBAND",34.99)
    add(D(17),"PAYPAL *BRIGHTAPPS",7.99)
    add(D(21),"CARD PEBBLE MOBILE",12.00)
    add(D(22),"DD WESTCOUNTRY WATER WW-118204",41.50)
    add(D(25),"BGC ACME MARINE LTD SALARY",0,2640.00)
    if D(28)<=end: add(D(28),"DD SUNRISE LIFE ASSURANCE",18.60)
    add(D(26),"TFR TO HARBOUR SAVER 4471",200.00)
    for _ in range(22):
        day=random.randint(1,28)
        if D(day)>end: continue
        desc,amt=random.choice([("CARD HARBOURSIDE GROCER",random.uniform(18,96)),("CARD TOR FUEL PLYMPTON",random.uniform(35,62)),("CARD MARKETPLACE ONLINE",random.uniform(8,45)),("CARD QUAYSIDE COFFEE",random.uniform(3,9)),("CARD BARBICAN PIZZA CO",random.uniform(22,48)),("ATM CASH HARBOUR BANK",40.0)])
        add(D(day),desc,round(amt,2))
add(dt.date(2026,10,12),"PAYPAL *DAILYLEDGER",39.00)
add(dt.date(2026,10,24),"CARD KIDZ CLUB HALF TERM CAMP",64.00)
add(dt.date(2026,11,14),"CARD RAILCARD ONLINE",30.00)
tx=[t for t in tx if start<=t[0]<=end]
tx.sort(key=lambda t:(t[0],t[3]==0))
bal=1184.32
rows=[["Date","Description","Paid out","Paid in","Balance"]]
rows.append([start.strftime("%d %b %Y"),"BALANCE BROUGHT FORWARD","","",f"{bal:,.2f}"])
for d,desc,o,i in tx:
    bal=bal-o+i
    rows.append([d.strftime("%d %b %Y"),desc,f"{o:,.2f}" if o else "",f"{i:,.2f}" if i else "",f"{bal:,.2f}"])
ss=getSampleStyleSheet()
h=ParagraphStyle("h",parent=ss["Title"],fontSize=18,textColor=colors.HexColor("#0b3a5b"),alignment=0,spaceAfter=2)
small=ParagraphStyle("s",parent=ss["Normal"],fontSize=9,leading=12)
warn=ParagraphStyle("w",parent=ss["Normal"],fontSize=9,textColor=colors.HexColor("#b00020"),leading=12)
doc=SimpleDocTemplate("TLA_demo_bank_statement_2026-09-01_2026-11-28.pdf",pagesize=A4,leftMargin=16*mm,rightMargin=16*mm,topMargin=14*mm,bottomMargin=14*mm,title="Harbour Bank sample statement (TLA demo)")
els=[Paragraph("Harbour Bank",h),
 Paragraph("<b>SAMPLE STATEMENT - TLA demo data. Fictional bank and customer, not a real account.</b>",warn),Spacer(1,4),
 Paragraph("Current Account statement<br/>Mr Sam Morgan, 14 Harbour View, Plymouth<br/>Sort code 00-00-00 &nbsp; Account 00001234<br/>Statement period: 01 Sep 2026 to 28 Nov 2026",small),Spacer(1,8)]
t=Table(rows,colWidths=[24*mm,82*mm,22*mm,22*mm,26*mm],repeatRows=1)
t.setStyle(TableStyle([("FONT",(0,0),(-1,-1),"Helvetica",8.2),("FONT",(0,0),(-1,0),"Helvetica-Bold",8.5),
 ("BACKGROUND",(0,0),(-1,0),colors.HexColor("#0b3a5b")),("TEXTCOLOR",(0,0),(-1,0),colors.white),
 ("ALIGN",(2,0),(-1,-1),"RIGHT"),("ROWBACKGROUNDS",(0,1),(-1,-1),[colors.white,colors.HexColor("#eef3f7")]),
 ("BOTTOMPADDING",(0,0),(-1,-1),3),("TOPPADDING",(0,0),(-1,-1),3)]))
els+=[t,Spacer(1,8),Paragraph(f"Closing balance 28 Nov 2026: <b>£{bal:,.2f}</b>",small),Spacer(1,4),Paragraph("SAMPLE STATEMENT - for testing the TLA training app only.",warn)]
def foot(c,d):
    c.saveState();c.setFont("Helvetica",7);c.setFillColor(colors.HexColor("#b00020"));c.drawString(16*mm,8*mm,"SAMPLE - TLA demo data - not a real bank statement");c.drawRightString(194*mm,8*mm,f"Page {d.page}");c.restoreState()
doc.build(els,onFirstPage=foot,onLaterPages=foot)
print(len(rows),bal)
