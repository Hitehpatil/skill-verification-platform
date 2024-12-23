

// // eslint-disable-next-line no-unused-vars
// import React from 'react';
// import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';
// import { format } from 'date-fns';

// // Styles for the certificate
// const styles = StyleSheet.create({
//   page: {
//     backgroundColor: '#fff',
//     padding: 20,
//   },
//   header: {
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   companyLogo: {
//     width: 80,
//     height: 80,
//     alignSelf: 'center',
//   },
//   title: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     color: '#000',
//     marginTop: 10,
//     textTransform: 'uppercase',
//   },
//   subTitle: {
//     fontSize: 14,
//     color: '#555',
//     marginVertical: 5,
//   },
//   certificateBody: {
//     margin: 20,
//     padding: 20,
//     borderWidth: 2,
//     borderColor: '#FFD700', // Gold border
//     borderRadius: 5,
//     textAlign: 'center',
//     backgroundColor: '#F5F5F5',
//   },
//   recipientName: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     marginVertical: 10,
//     color: '#000',
//   },
//   message: {
//     fontSize: 14,
//     color: '#444',
//     lineHeight: 1.5,
//     marginVertical: 10,
//   },
//   dateAndSignatureSection: {
//     marginTop: 40,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   signatureWrapper: {
//     alignItems: 'center',
//   },
//   signatureImage: {
//     width: 100,
//     height: 40,
//     marginBottom: 5,
//   },
//   signatureText: {
//     fontSize: 12,
//     color: '#444',
//   },
//   dateWrapper: {
//     alignItems: 'flex-end',
//   },
//   dateText: {
//     fontSize: 12,
//     color: '#444',
//   },
//   footerSeal: {
//     marginTop: 30,
//     alignItems: 'center',
//   },
//   sealImage: {
//     width: 60,
//     height: 60,
//   },
// });

// export const Certificate = ({ userName, userEmail, score, totalQuestions }) => {
//   const currentDate = format(new Date(), 'MMMM dd, yyyy');
//   const percentage = ((score / totalQuestions) * 100).toFixed(1);

//   return (
//     <Document>
//       <Page size="A4" style={styles.page}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Certificate of Achievement</Text>
//           <Text style={styles.subTitle}>
//             The certificate proudly presented to
//           </Text>
//         </View>

//         {/* Main Certificate Body */}
//         <View style={styles.certificateBody}>
//           <Text style={styles.recipientName}>{userName}</Text>
//           <Text style={styles.message}>
//             This certificate is awarded in recognition of successfully completing
//             the HTML Proficiency Quiz with an outstanding score of {score} out of{' '}
//             {totalQuestions} ({percentage}%).
//           </Text>
//           <Text style={styles.message}>{userEmail}</Text>
//         </View>

//         {/* Date and Signature Section */}
//         <View style={styles.dateAndSignatureSection}>
//           {/* Signature */}
//           <View style={styles.signatureWrapper}>
//             <Image
//               src="/mnt/data/image.png" // Path to uploaded signature image
//               style={styles.signatureImage}
//             />
//             <Text style={styles.signatureText}>Quiz Administrator</Text>
//           </View>

//           {/* Date */}
//           <View style={styles.dateWrapper}>
//             <Text style={styles.dateText}>Date: {currentDate}</Text>
//           </View>
//         </View>

//         {/* Footer: Seal or Award Logo */}
//         <View style={styles.footerSeal}>
//           <Image
//             src="https://via.placeholder.com/60x60" // Placeholder for the seal image; replace with actual seal/logo image URL
//             style={styles.sealImage}
//           />
//         </View>
//       </Page>
//     </Document>
//   );
// };


// eslint-disable-next-line no-unused-vars
import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';
import { format } from 'date-fns';

// Styles for the certificate
const styles = StyleSheet.create({
  page: {
    backgroundColor: '#faf9f6',
    padding: 30,
  },
  header: {
    textAlign: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  certificateBody: {
    margin: 20,
    padding: 30,
    borderWidth: 3,
    borderColor: '#ffd700', // Gold border
    borderRadius: 5,
    textAlign: 'center',
    backgroundColor: '#fff',
  },
  recipientName: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#000',
  },
  motivationalMessage: {
    fontSize: 18,
    fontStyle: 'italic',
    color: '#555',
    marginVertical: 10,
  },
  message: {
    fontSize: 16,
    color: '#444',
    lineHeight: 1.5,
    marginVertical: 15,
  },
  dateAndSignatureSection: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  signatureWrapper: {
    alignItems: 'center',
  },
  signatureImage: {
    width: 120,
    height: 60,
    marginBottom: 5,
  },
  signatureText: {
    fontSize: 14,
    color: '#444',
  },
  dateWrapper: {
    alignItems: 'flex-end',
  },
  dateText: {
    fontSize: 14,
    color: '#444',
  },
});

export const Certificate = ({ userName, score, totalQuestions }) => {
  const currentDate = format(new Date(), 'MMMM dd, yyyy');
  const percentage = ((score / totalQuestions) * 100).toFixed(1);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            src="/mnt/data/logo.png" // Path to uploaded logo image
            style={styles.logo}
          />
          <Text style={styles.title}>Certificate of Appreciation</Text>
          <Text style={styles.subTitle}>This certificate is presented to:</Text>
        </View>

        {/* Main Certificate Body */}
        <View style={styles.certificateBody}>
          <Text style={styles.recipientName}>{userName}</Text>
          <Text style={styles.motivationalMessage}>
            "Your hard work and determination inspire us all!"
          </Text>
          <Text style={styles.message}>
            In recognition for successfully completing the quiz with an outstanding
            score of {score} out of {totalQuestions} ({percentage}%).
          </Text>
        </View>

        {/* Date and Signature Section */}
        <View style={styles.dateAndSignatureSection}>
          {/* Date */}
          <View style={styles.dateWrapper}>
            <Text style={styles.dateText}>Date: {currentDate}</Text>
          </View>

          {/* Signature */}
          <View style={styles.signatureWrapper}>
            <Image
              src="/mnt/data/signature.png" // Path to uploaded signature image
              style={styles.signatureImage}
            />
            <Text style={styles.signatureText}>Quiz Administrator</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};