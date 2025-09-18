import React, { CSSProperties, ReactNode } from 'react';

type TextTag =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'p'
  | 'span'
  | 'div'
  | 'label'
  | 'strong';

interface CustomTextProps {
  fontSize?: CSSProperties['fontSize'];
  lineHeight?: string;
  letterSpacing?: string;
  fontFamily?: string;
  fontWeight?: CSSProperties['fontWeight'];
  headingLevel?: TextTag;
  children: ReactNode;
  className?: any;
}

const CustomText: React.FC<CustomTextProps> = ({
  fontSize = '16px',
  lineHeight = '1.5',
  letterSpacing = '0',
  fontFamily,
  fontWeight = 'normal',
  headingLevel = 'p',
  children,
  className,
}) => {
  const Tag = headingLevel;

  const customStyles: CSSProperties = {
    fontSize,
    lineHeight,
    letterSpacing,
    fontFamily,
    fontWeight,
  };

  return (
    <Tag style={customStyles} className={className}>
      {children}
    </Tag>
  );
};

export default CustomText;

//Usage
// import React from 'react';
// import {CustomText} from '@/components';

// const App: React.FC = () => {
//   return (
//     <div>
//       <CustomText
//         headingLevel="h1"
//         fontSize="36px"
//         fontWeight="bold"
//         fontFamily="Helvetica, sans-serif"
//         letterSpacing="1px"
//         lineHeight="1.2"
//         className="my-2"
//       >
//         This is a dynamic H1
//       </CustomText>

//       <CustomText
//         headingLevel="h3"
//         fontSize="24px"
//         fontFamily="'Georgia', serif"
//         fontWeight="normal"
//         letterSpacing="0.2px"
//         className="my-2"
//       >
//         This is a custom H3 with serif font
//       </CustomText>

//       <CustomText fontSize="14px" headingLevel="span"
//         className="my-2"
//>
//         Inline span with small text
//       </CustomText>
//     </div>
//   );
// };

// export default App;
