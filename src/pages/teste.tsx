import {DefaultTemplate} from "@/templates/Default";
import {Container} from "@/components/Container";
import {Wrapper} from "@/components/Wrapper";
import {Box, Flex, SimpleGrid, Stack} from "@chakra-ui/react";
import {Text} from "@/components/Text";
import {useWindow} from "@/hooks/useWindow";
import {Button} from "@/components/Button";
import ArrowTopRight from "../../public/icons/arrow-right-top.svg"
import {Accordion} from "@/components/Accordion";
import {Link} from "@/components/Link";
import ArrowDown from "../../public/icons/arrow-down.svg"
import BoletaaiLogo from "../../public/logo.svg"
import Slide from "react-reveal/Slide";
import {handleGoToNextSection} from "@/pages/nossos-servicos";

export default function Home() {
    const {isMobile} = useWindow({})

    const OpportunityItem = () => {
        return (
            <Flex className={`flex-1 bg-white rounded-[24px] p-4 items-center gap-6`}>
                <Flex className={`w-12 h-12 bg-blue_primary rounded-[12px]`}>
                </Flex>
                <Text className={`!text-gray_1 h2-semibold`}>Cáculo de IR</Text>
            </Flex>
        )
    }
    return (
<div>
            <Container className={`relative bg-green h-48`}>

                <Box className="absolute bg-red w-24 h-24 z-50 top-0 right-0">
                    
                </Box>
            </Container>
            
            

            <Container className={`relative bg-red h-auto`}>
            <Stack className="z-[100]"><Text>Arbitrary values
If you need to use a one-off background-image value that doesn’t make sense to include in your theme, use square brackets to generate a property on the fly using any arbitrary value.Arbitrary values
If you need to use a one-off background-image value that doesn’t make sense to include in your theme, use square brackets to generate a property on the fly using any arbitrary value.Arbitrary values
If you need to use a one-off background-image value that doesn’t make sense to include in your theme, use square brackets to generate a property on the fly using any arbitrary value.Arbitrary values
If you need to use a one-off background-image value that doesn’t make sense to include in your theme, use square brackets to generate a property on the fly using any arbitrary value.</Text></Stack>

                
            </Container>


            <Container className={`relative bg-red h-full mt-12 flex-col`}>

            <Stack className="absolute bg-black w-6 z-50 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 h-full">
                    <div>.</div>
                </Stack>

                <Stack className="absolute bg-black w-6 z-50 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-45 h-full">
                    <div>.</div>
                </Stack>

                <Stack className="absolute bg-black w-6 z-50 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-45 h-full">
                    <div>.</div>
                </Stack>

                 <Stack className="absolute bg-black w-24 z-50 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 h-24">
                    <div>.</div>
                </Stack>          
            {/* <Box className="bg-white rounded-md p-4 w-2/5 xl:w-1/3 absolute z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-[90%]">
    <Text className="!text-red">Atesdgsdgsed to use a one-ofed to use a one-off background-ed to use a one-off background-ed to use a one-off background-ed to use a one-off background-ed to use a one-off background-ed to use a one-off background-ed to use a one-off background-ed to use a one-off background-ed to use a one-off background-f background-ed to use a one-off background-dgsdxt</Text>
  </Box> */}

        
                
            </Container>


            </div>
    )
}
